"""
================================================================
  MEDIFLOW — server.py
  Backend Python / Flask
  
  Fonctionnalités:
  - Serveur de fichiers statiques (HTML/CSS/JS)
  - API REST pour l'IA diagnostique (Anthropic)
  - Export Excel serveur
  - Gestion sessions simple en mémoire
  
  Installation:
    pip install flask flask-cors anthropic openpyxl xlsxwriter
  
  Lancement:
    python server.py
  
  Accès:
    http://localhost:5000
================================================================
"""

import os
import json
import datetime
import io
from functools import wraps

try:
    from flask import Flask, request, jsonify, send_from_directory, send_file, session
    from flask_cors import CORS
except ImportError:
    print("⚠️  Flask non installé. Exécutez: pip install flask flask-cors")
    exit(1)

try:
    import anthropic
    ANTHROPIC_AVAILABLE = True
except ImportError:
    ANTHROPIC_AVAILABLE = False
    print("ℹ️  Module 'anthropic' non disponible. Seule la base locale sera utilisée.")

try:
    import openpyxl
    EXCEL_AVAILABLE = True
except ImportError:
    EXCEL_AVAILABLE = False
    print("ℹ️  Module 'openpyxl' non disponible. Export Excel désactivé côté serveur.")


# ─── APP CONFIG ───
app = Flask(__name__, static_folder='.', static_url_path='')
app.secret_key = os.environ.get('SECRET_KEY', 'mediflow-secret-2024-!@#')
CORS(app, origins=['http://localhost:5000', 'http://127.0.0.1:5000'])

# ─── ANTHROPIC CLIENT ───
anthropic_client = None
if ANTHROPIC_AVAILABLE:
    api_key = os.environ.get('ANTHROPIC_API_KEY', '')
    if api_key:
        anthropic_client = anthropic.Anthropic(api_key=api_key)
        print(f"✅ Anthropic API configurée via variable d'environnement.")

# ─── IN-MEMORY DATA (backup si localStorage indisponible) ───
# Note: L'application principale utilise localStorage côté client.
# Ce backend sert de fallback et de persistance serveur.
USERS_FILE = 'mediflow_data.json'

def load_data():
    """Charge les données depuis le fichier JSON de persistance."""
    if os.path.exists(USERS_FILE):
        try:
            with open(USERS_FILE, 'r', encoding='utf-8') as f:
                return json.load(f)
        except:
            pass
    return {
        'users': [], 'patients': [], 'departments': [],
        'diseases': [], 'symptoms': [], 'login_log': [], 'ai_log': []
    }

def save_data(data):
    """Sauvegarde les données dans le fichier JSON."""
    try:
        with open(USERS_FILE, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        return True
    except Exception as e:
        print(f"Erreur sauvegarde: {e}")
        return False


# ================================================================
#  ROUTES STATIQUES
# ================================================================

@app.route('/')
def index():
    """Page principale de l'application."""
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def static_files(filename):
    """Sert les fichiers statiques (CSS, JS, etc.)."""
    return send_from_directory('.', filename)


# ================================================================
#  API — DIAGNOSTIC IA
# ================================================================

@app.route('/api/diagnose', methods=['POST'])
def diagnose():
    """
    Endpoint principal pour le diagnostic IA.
    
    Corps de la requête (JSON):
    {
        "symptoms": "description des symptômes",
        "api_key": "sk-ant-..." (optionnel, sinon utilise variable env)
    }
    
    Réponse:
    {
        "results": [
            {"name": "Grippe", "probability": 87, "specialty": "pneumologie"},
            ...
        ],
        "source": "anthropic" | "local",
        "timestamp": "2024-01-01T12:00:00"
    }
    """
    data = request.get_json()
    if not data or 'symptoms' not in data:
        return jsonify({'error': 'Paramètre "symptoms" requis'}), 400

    symptoms_text = data.get('symptoms', '').strip()
    if not symptoms_text:
        return jsonify({'error': 'Description des symptômes vide'}), 400

    user_api_key = data.get('api_key', '')
    patient_info = data.get('patient_info', {})

    # Essayer Anthropic en priorité
    if ANTHROPIC_AVAILABLE and (user_api_key or anthropic_client):
        try:
            client = anthropic.Anthropic(api_key=user_api_key) if user_api_key else anthropic_client
            results = call_anthropic(client, symptoms_text, patient_info)
            if results:
                return jsonify({
                    'results': results,
                    'source': 'anthropic',
                    'timestamp': datetime.datetime.now().isoformat()
                })
        except Exception as e:
            print(f"Erreur Anthropic: {e}")

    # Fallback: base locale
    results = local_diagnosis_engine(symptoms_text)
    return jsonify({
        'results': results,
        'source': 'local',
        'timestamp': datetime.datetime.now().isoformat()
    })


def call_anthropic(client, symptoms_text: str, patient_info: dict = None) -> list:
    """
    Appelle l'API Anthropic Claude pour le diagnostic.
    
    Args:
        client: Instance Anthropic
        symptoms_text: Description des symptômes
        patient_info: Informations optionnelles du patient (âge, genre...)
    
    Returns:
        Liste de diagnostics avec probabilités
    """
    patient_context = ""
    if patient_info:
        age = patient_info.get('age', '')
        genre = patient_info.get('genre', '')
        if age:
            patient_context += f" Patient âgé de {age} ans."
        if genre:
            patient_context += f" Genre: {'masculin' if genre=='M' else 'féminin'}."

    system_prompt = """Tu es un assistant médical expert spécialisé en médecine tropicale et générale africaine. 
Analyse les symptômes décrits et retourne UNIQUEMENT du JSON valide (sans markdown, sans backticks, sans commentaires) au format:
[{"name":"Nom de la maladie","probability":85,"specialty":"Spécialité médicale","description":"Brève explication clinique"}]

Règles:
- Maximum 5 diagnostics
- Probabilités entre 1 et 99
- Ordonnés par probabilité décroissante
- Tenir compte des pathologies tropicales (paludisme, fièvre typhoïde, tuberculose, etc.)
- La spécialité doit correspondre au département hospitalier approprié"""

    message = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=800,
        system=system_prompt,
        messages=[{
            "role": "user",
            "content": f"Symptômes:{patient_context} {symptoms_text}"
        }]
    )

    response_text = message.content[0].text.strip()
    # Nettoyer les backticks markdown si présents
    response_text = response_text.replace('```json', '').replace('```', '').strip()
    
    results = json.loads(response_text)
    # Normaliser les probabilités
    return [
        {
            'name': r.get('name', ''),
            'probability': max(1, min(99, int(r.get('probability', 50)))),
            'specialty': r.get('specialty', ''),
            'description': r.get('description', '')
        }
        for r in results if r.get('name')
    ]


# ─── BASE DE DONNÉES LOCALE ───
LOCAL_DISEASES = [
    {'name': 'Grippe', 'keywords': ['fievre','toux','fatigue','douleur musculaire','maux tete','courbatures'], 'probability': 0.9, 'specialty': 'pneumologie'},
    {'name': 'COVID-19', 'keywords': ['fievre','toux','fatigue','essoufflement','perte gout','odorat'], 'probability': 0.87, 'specialty': 'pneumologie'},
    {'name': 'Pneumonie', 'keywords': ['fievre','toux','essoufflement','douleur poitrine','crachat','expectoration'], 'probability': 0.88, 'specialty': 'pneumologie'},
    {'name': 'Paludisme', 'keywords': ['fievre','maux tete','frissons','fatigue','vomissement','transpiration'], 'probability': 0.90, 'specialty': 'infectiologie'},
    {'name': 'Fièvre Typhoïde', 'keywords': ['fievre','douleur ventre','diarrhee','fatigue','malaise'], 'probability': 0.85, 'specialty': 'infectiologie'},
    {'name': 'Tuberculose', 'keywords': ['toux','sang','hemoptysie','perte poids','fatigue','fievre','nuit'], 'probability': 0.86, 'specialty': 'infectiologie'},
    {'name': 'Hypertension Artérielle', 'keywords': ['maux tete','vertiges','palpitations','vision trouble','fatigue'], 'probability': 0.75, 'specialty': 'cardiologie'},
    {'name': 'Infarctus du Myocarde', 'keywords': ['douleur poitrine','essoufflement','nausee','palpitation','bras'], 'probability': 0.95, 'specialty': 'cardiologie'},
    {'name': 'AVC', 'keywords': ['paralysie','confusion','maux tete','vision','parole','elocution'], 'probability': 0.92, 'specialty': 'neurologie'},
    {'name': 'Migraine', 'keywords': ['maux tete','nausee','vision','lumiere','son','pulsatile'], 'probability': 0.80, 'specialty': 'neurologie'},
    {'name': 'Diabète Type 2', 'keywords': ['soif','miction','fatigue','perte poids','vision','fourmillement'], 'probability': 0.78, 'specialty': 'endocrinologie'},
    {'name': 'Appendicite', 'keywords': ['douleur ventre','fievre','nausee','vomissement','fosse iliaque'], 'probability': 0.87, 'specialty': 'chirurgie'},
    {'name': 'Gastro-entérite', 'keywords': ['diarrhee','vomissement','douleur ventre','fievre','nausee'], 'probability': 0.90, 'specialty': 'gastro'},
    {'name': 'Hépatite', 'keywords': ['jaunisse','fatigue','nausee','douleur ventre','ictere','foie'], 'probability': 0.82, 'specialty': 'gastro'},
    {'name': 'Anémie', 'keywords': ['fatigue','paleur','vertiges','palpitation','essoufflement','teint'], 'probability': 0.80, 'specialty': 'hematologie'},
    {'name': 'Infection Urinaire', 'keywords': ['miction','douleur', 'brulement','urine','frequente','lombaire'], 'probability': 0.88, 'specialty': 'urologie'},
    {'name': 'Conjonctivite', 'keywords': ['oeil rouge','larmoiement','vision','demangeaison','oeil'], 'probability': 0.85, 'specialty': 'ophtalmologie'},
    {'name': 'Otite', 'keywords': ['oreille','douleur','fievre','entendre','mal','auditif'], 'probability': 0.83, 'specialty': 'orl'},
    {'name': 'Dermatite', 'keywords': ['eruption','demangeaison','peau','rouge','rash','urticaire'], 'probability': 0.80, 'specialty': 'dermatologie'},
    {'name': 'Fracture', 'keywords': ['douleur','os','traumatisme','chute','fracture','gonflement'], 'probability': 0.90, 'specialty': 'orthopedie'},
]

def local_diagnosis_engine(symptoms_text: str) -> list:
    """
    Moteur de diagnostic local basé sur la correspondance de mots-clés.
    Utilisé quand l'API Anthropic n'est pas disponible.
    """
    text = symptoms_text.lower()
    # Normaliser les accents
    import unicodedata
    text = ''.join(c for c in unicodedata.normalize('NFD', text) if unicodedata.category(c) != 'Mn')

    scored = []
    for disease in LOCAL_DISEASES:
        keywords = disease['keywords']
        matched = sum(1 for kw in keywords if kw in text)
        if matched == 0:
            continue
        recall = matched / len(keywords)
        # Score pondéré
        score = recall * disease['probability']
        probability = min(99, max(5, int(score * 100)))
        scored.append({
            'name': disease['name'],
            'probability': probability,
            'specialty': disease['specialty'],
            'description': ''
        })

    scored.sort(key=lambda x: x['probability'], reverse=True)
    return scored[:5]


# ================================================================
#  API — EXPORT EXCEL SERVEUR
# ================================================================

@app.route('/api/export/patients', methods=['POST'])
def export_patients():
    """
    Génère un fichier Excel des patients côté serveur.
    
    Corps de la requête (JSON):
    {
        "patients": [...],
        "department": "Cardiologie",
        "date": "2024-01-01"
    }
    """
    if not EXCEL_AVAILABLE:
        return jsonify({'error': 'Module openpyxl non installé. Exécutez: pip install openpyxl'}), 500

    data = request.get_json()
    patients = data.get('patients', [])
    dept_name = data.get('department', 'Hôpital')
    export_date = data.get('date', datetime.date.today().isoformat())

    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Patients"

    # Styles
    from openpyxl.styles import Font, Fill, PatternFill, Alignment, Border, Side
    from openpyxl.utils import get_column_letter

    header_font = Font(bold=True, color="FFFFFF", name="Calibri", size=11)
    header_fill = PatternFill(start_color="0A1F3C", end_color="0A1F3C", fill_type="solid")

    # Titre
    ws.merge_cells('A1:H1')
    ws['A1'] = f"MEDIFLOW — Rapport Patients {dept_name} — {export_date}"
    ws['A1'].font = Font(bold=True, size=14, color="0A1F3C", name="Calibri")
    ws['A1'].alignment = Alignment(horizontal='center')

    ws.row_dimensions[1].height = 30
    ws.row_dimensions[2].height = 8  # Espace

    # En-têtes
    headers = ['Prénom', 'Nom', 'Âge', 'Genre', 'Téléphone', 'Motif', 'Statut', 'Heure arrivée']
    for col, header in enumerate(headers, 1):
        cell = ws.cell(row=3, column=col, value=header)
        cell.font = header_font
        cell.fill = header_fill
        cell.alignment = Alignment(horizontal='center', vertical='center')

    ws.row_dimensions[3].height = 22

    # Données
    status_map = {'waiting': 'En attente', 'in_consultation': 'En consultation', 'done': 'Terminé'}
    for row_idx, patient in enumerate(patients, 4):
        ws.cell(row=row_idx, column=1, value=patient.get('prenom', ''))
        ws.cell(row=row_idx, column=2, value=patient.get('nom', ''))
        ws.cell(row=row_idx, column=3, value=patient.get('age', ''))
        ws.cell(row=row_idx, column=4, value='Masculin' if patient.get('genre')=='M' else 'Féminin')
        ws.cell(row=row_idx, column=5, value=patient.get('telephone', ''))
        ws.cell(row=row_idx, column=6, value=patient.get('motif', ''))
        ws.cell(row=row_idx, column=7, value=status_map.get(patient.get('status',''), patient.get('status','')))
        # Formatage date
        registered_at = patient.get('registeredAt', '')
        if registered_at:
            try:
                dt = datetime.datetime.fromisoformat(registered_at.replace('Z','+00:00'))
                ws.cell(row=row_idx, column=8, value=dt.strftime('%d/%m/%Y %H:%M'))
            except:
                ws.cell(row=row_idx, column=8, value=registered_at)

    # Largeurs colonnes
    col_widths = [14, 14, 6, 10, 14, 40, 16, 18]
    for i, width in enumerate(col_widths, 1):
        ws.column_dimensions[get_column_letter(i)].width = width

    # Sauvegarder dans buffer
    buffer = io.BytesIO()
    wb.save(buffer)
    buffer.seek(0)

    filename = f"Patients_{dept_name}_{export_date}.xlsx".replace(' ', '_')
    return send_file(
        buffer,
        as_attachment=True,
        download_name=filename,
        mimetype='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )


# ================================================================
#  API — SANTÉ SYSTÈME
# ================================================================

@app.route('/api/health', methods=['GET'])
def health():
    """Vérification de l'état du serveur."""
    return jsonify({
        'status': 'ok',
        'version': '2.0.0',
        'system': 'MediFlow Hôpital',
        'timestamp': datetime.datetime.now().isoformat(),
        'features': {
            'anthropic_available': ANTHROPIC_AVAILABLE and bool(anthropic_client),
            'excel_export': EXCEL_AVAILABLE,
            'api_key_configured': bool(os.environ.get('ANTHROPIC_API_KEY')),
        }
    })


@app.route('/api/info', methods=['GET'])
def api_info():
    """Informations sur les endpoints disponibles."""
    return jsonify({
        'endpoints': [
            {'method': 'POST', 'path': '/api/diagnose', 'description': 'Diagnostic IA (Anthropic ou local)'},
            {'method': 'POST', 'path': '/api/export/patients', 'description': 'Export Excel patients'},
            {'method': 'GET',  'path': '/api/health', 'description': 'Statut du serveur'},
        ],
        'usage': {
            'diagnose': {
                'body': {
                    'symptoms': 'Description textuelle des symptômes (obligatoire)',
                    'api_key': 'Clé API Anthropic (optionnel, sinon variable env ANTHROPIC_API_KEY)',
                    'patient_info': {'age': 35, 'genre': 'M'}
                }
            }
        }
    })


# ================================================================
#  DÉMARRAGE
# ================================================================

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('DEBUG', 'true').lower() == 'true'

    print("\n" + "="*60)
    print("   MEDIFLOW — Système Hospitalier Intelligent")
    print("="*60)
    print(f"   🌐 URL:          http://localhost:{port}")
    print(f"   🔬 API Santé:    http://localhost:{port}/api/health")
    print(f"   🧠 IA Anthropic: {'✅ Configurée' if anthropic_client else '⚠️  Non configurée (base locale active)'}")
    print(f"   📊 Export Excel: {'✅ Disponible' if EXCEL_AVAILABLE else '⚠️  pip install openpyxl'}")
    print("\n   Comptes de démonstration:")
    print("   → admin@mediflow.com     / Admin@2024  (Administrateur)")
    print("   → reception@mediflow.com / reception123 (Réception)")
    print("   → cardio@mediflow.com    / Cardio@123  (Cardiologie)")
    print("   → pneumo@mediflow.com    / Pneumo@123  (Pneumologie)")
    print("   → urgences@mediflow.com  / Urgence@123 (Urgences)")
    print("\n   Variables d'environnement:")
    print("   → ANTHROPIC_API_KEY=sk-ant-... (pour activer l'IA Claude)")
    print("   → PORT=5000 (port du serveur)")
    print("="*60 + "\n")

    app.run(host='0.0.0.0', port=port, debug=debug)
