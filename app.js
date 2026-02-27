// ================================================================
//  MEDIFLOW — app.js
//  Architecture: SPA (Single Page Application)
//  Storage: localStorage (clé préfixe "mf_")
// ================================================================

// ─── DEPARTMENTS CONFIG (avec emojis médicaux comme logos) ───
const DEPT_REGISTRY = [
  { id:'reception',      name:'Réception',              emoji:'🏥', icon:'clipboard-list',    color:'blue',    gradient:'#2563eb,#1d4ed8', isDefault:true },
  { id:'cardiologie',    name:'Cardiologie',             emoji:'❤️', icon:'heart-pulse',       color:'red',     gradient:'#dc2626,#991b1b', isDefault:true },
  { id:'neurologie',     name:'Neurologie',              emoji:'🧠', icon:'brain',              color:'purple',  gradient:'#7c3aed,#5b21b6', isDefault:true },
  { id:'pneumologie',    name:'Pneumologie',             emoji:'🫁', icon:'wind',               color:'teal',    gradient:'#0d9488,#0f766e', isDefault:true },
  { id:'gastro',         name:'Gastro-entérologie',      emoji:'🫃', icon:'utensils',           color:'lime',    gradient:'#65a30d,#4d7c0f', isDefault:true },
  { id:'ophtalmologie',  name:'Ophtalmologie',           emoji:'👁️', icon:'eye',                color:'cyan',    gradient:'#0891b2,#0e7490', isDefault:true },
  { id:'dermatologie',   name:'Dermatologie',            emoji:'🩹', icon:'scan',               color:'yellow',  gradient:'#ca8a04,#a16207', isDefault:true },
  { id:'pediatrie',      name:'Pédiatrie',               emoji:'👶', icon:'baby',               color:'pink',    gradient:'#db2777,#be185d', isDefault:true },
  { id:'gynecologie',    name:'Gynécologie-Obstétrique', emoji:'🤰', icon:'heart',              color:'rose',    gradient:'#e11d48,#be123c', isDefault:true },
  { id:'orthopedie',     name:'Orthopédie',              emoji:'🦴', icon:'bone',               color:'orange',  gradient:'#ea580c,#c2410c', isDefault:true },
  { id:'orl',            name:'ORL',                     emoji:'👂', icon:'ear',                color:'sky',     gradient:'#0284c7,#0369a1', isDefault:true },
  { id:'stomatologie',   name:'Stomatologie / Dentaire', emoji:'🦷', icon:'smile',              color:'cyan',    gradient:'#0891b2,#0c4a6e', isDefault:true },
  { id:'psychiatrie',    name:'Psychiatrie',             emoji:'🧘', icon:'brain-circuit',      color:'violet',  gradient:'#7c3aed,#4c1d95', isDefault:true },
  { id:'urologie',       name:'Urologie',                emoji:'🫀', icon:'droplets',           color:'indigo',  gradient:'#4f46e5,#3730a3', isDefault:true },
  { id:'endocrinologie', name:'Endocrinologie',          emoji:'⚖️', icon:'thermometer',        color:'amber',   gradient:'#d97706,#b45309', isDefault:true },
  { id:'rhumatologie',   name:'Rhumatologie',            emoji:'🦿', icon:'bone',               color:'orange',  gradient:'#ea580c,#9a3412', isDefault:true },
  { id:'nephrologie',    name:'Néphrologie',             emoji:'🫘', icon:'droplet',            color:'blue',    gradient:'#2563eb,#1e40af', isDefault:true },
  { id:'oncologie',      name:'Oncologie',               emoji:'🔬', icon:'microscope',         color:'purple',  gradient:'#9333ea,#6b21a8', isDefault:true },
  { id:'hematologie',    name:'Hématologie',             emoji:'🩸', icon:'droplet',            color:'red',     gradient:'#dc2626,#7f1d1d', isDefault:true },
  { id:'infectiologie',  name:'Infectiologie',           emoji:'🦠', icon:'shield',             color:'green',   gradient:'#16a34a,#15803d', isDefault:true },
  { id:'chirurgie',      name:'Chirurgie Générale',      emoji:'🔪', icon:'scissors',           color:'red',     gradient:'#dc2626,#b91c1c', isDefault:true },
  { id:'urgences',       name:'Urgences',                emoji:'🚨', icon:'zap',                color:'red',     gradient:'#dc2626,#450a0a', isDefault:true },
  { id:'anesthesie',     name:'Anesthésie-Réanimation',  emoji:'💉', icon:'syringe',            color:'teal',    gradient:'#0d9488,#134e4a', isDefault:true },
  { id:'radiologie',     name:'Radiologie / Imagerie',   emoji:'🩻', icon:'scan-line',          color:'slate',   gradient:'#475569,#334155', isDefault:true },
  { id:'laboratoire',    name:'Laboratoire',             emoji:'🧪', icon:'flask-conical',      color:'amber',   gradient:'#d97706,#78350f', isDefault:true },
  { id:'kinesitherapie', name:'Kinésithérapie',          emoji:'🏋️', icon:'activity',           color:'green',   gradient:'#16a34a,#166534', isDefault:true },
  { id:'medecine_interne',name:'Médecine Interne',       emoji:'🩺', icon:'stethoscope',        color:'blue',    gradient:'#2563eb,#1e3a8a', isDefault:true },
  { id:'pharmacie',      name:'Pharmacie',               emoji:'💊', icon:'pill',               color:'emerald', gradient:'#059669,#065f46', isDefault:true },
];

const COLOR_MAP = {
  red:     { bg:'bg-red-100',    text:'text-red-600',    hex:'#dc2626' },
  blue:    { bg:'bg-blue-100',   text:'text-blue-600',   hex:'#2563eb' },
  green:   { bg:'bg-green-100',  text:'text-green-600',  hex:'#16a34a' },
  purple:  { bg:'bg-purple-100', text:'text-purple-600', hex:'#7c3aed' },
  yellow:  { bg:'bg-yellow-100', text:'text-yellow-600', hex:'#ca8a04' },
  pink:    { bg:'bg-pink-100',   text:'text-pink-600',   hex:'#db2777' },
  cyan:    { bg:'bg-cyan-100',   text:'text-cyan-600',   hex:'#0891b2' },
  orange:  { bg:'bg-orange-100', text:'text-orange-600', hex:'#ea580c' },
  teal:    { bg:'bg-teal-100',   text:'text-teal-600',   hex:'#0d9488' },
  indigo:  { bg:'bg-indigo-100', text:'text-indigo-600', hex:'#4f46e5' },
  lime:    { bg:'bg-lime-100',   text:'text-lime-700',   hex:'#65a30d' },
  amber:   { bg:'bg-amber-100',  text:'text-amber-600',  hex:'#d97706' },
  violet:  { bg:'bg-violet-100', text:'text-violet-600', hex:'#7c3aed' },
  rose:    { bg:'bg-rose-100',   text:'text-rose-600',   hex:'#e11d48' },
  sky:     { bg:'bg-sky-100',    text:'text-sky-600',    hex:'#0284c7' },
  slate:   { bg:'bg-slate-100',  text:'text-slate-600',  hex:'#475569' },
  emerald: { bg:'bg-emerald-100',text:'text-emerald-600',hex:'#059669' },
};

const DEFAULT_SYMPTOMS = [
  {id:'fievre',name:'Fièvre'},{id:'maux_tete',name:'Maux de tête'},
  {id:'toux',name:'Toux'},{id:'fatigue',name:'Fatigue'},
  {id:'douleur_poitrine',name:'Douleur thoracique'},{id:'essoufflement',name:'Essoufflement'},
  {id:'nausees',name:'Nausées'},{id:'vomissements',name:'Vomissements'},
  {id:'diarrhee',name:'Diarrhée'},{id:'eruption',name:'Éruption cutanée'},
  {id:'demangeaisons',name:'Démangeaisons'},{id:'douleur_ventre',name:'Douleur abdominale'},
  {id:'douleur_dos',name:'Douleur dorsale'},{id:'articulations',name:'Douleur articulaire'},
  {id:'vision',name:'Troubles visuels'},{id:'vertiges',name:'Vertiges'},
  {id:'palpitations',name:'Palpitations'},{id:'perte_poids',name:'Perte de poids'},
  {id:'soif',name:'Soif excessive'},{id:'miction',name:'Mictions fréquentes'},
  {id:'saignement',name:'Saignement'},{id:'confusion',name:'Confusion'},
  {id:'convulsions',name:'Convulsions'},{id:'paralysie',name:'Paralysie'},
  {id:'tachycardie',name:'Tachycardie'},{id:'oedeme',name:'Œdème'},
  {id:'jaunisse',name:'Jaunisse'},{id:'anxiete',name:'Anxiété'},
  {id:'insomnie',name:'Insomnie'},{id:'cyanose',name:'Cyanose'},
  {id:'hemoptysie',name:'Hémoptysie'},{id:'dysphagie',name:'Dysphagie'},
  {id:'anurie',name:'Anurie'},{id:'polyurie',name:'Polyurie'},
  {id:'douleur_lombaire',name:'Douleur lombaire'},{id:'enrouement',name:'Enrouement'},
];

const DEFAULT_DISEASES = [
  {id:'grippe',name:'Grippe',symptoms:['fievre','toux','fatigue','maux_tete','douleur_dos'],probability:0.9,specialty:'pneumologie'},
  {id:'covid',name:'COVID-19',symptoms:['fievre','toux','fatigue','essoufflement'],probability:0.87,specialty:'pneumologie'},
  {id:'pneumonie',name:'Pneumonie',symptoms:['fievre','toux','essoufflement','douleur_poitrine','fatigue'],probability:0.88,specialty:'pneumologie'},
  {id:'asthme',name:'Asthme',symptoms:['essoufflement','toux','palpitations'],probability:0.85,specialty:'pneumologie'},
  {id:'hta',name:'Hypertension Artérielle',symptoms:['maux_tete','vertiges','palpitations','vision','fatigue'],probability:0.75,specialty:'cardiologie'},
  {id:'infarctus',name:'Infarctus du Myocarde',symptoms:['douleur_poitrine','essoufflement','nausees','palpitations','tachycardie'],probability:0.95,specialty:'cardiologie'},
  {id:'insuf_card',name:'Insuffisance Cardiaque',symptoms:['essoufflement','fatigue','oedeme','tachycardie'],probability:0.85,specialty:'cardiologie'},
  {id:'arythmie',name:'Arythmie Cardiaque',symptoms:['palpitations','tachycardie','vertiges','essoufflement'],probability:0.82,specialty:'cardiologie'},
  {id:'avc',name:'Accident Vasculaire Cérébral',symptoms:['paralysie','confusion','maux_tete','vision'],probability:0.92,specialty:'neurologie'},
  {id:'migraine',name:'Migraine',symptoms:['maux_tete','nausees','vision','vertiges'],probability:0.8,specialty:'neurologie'},
  {id:'epilepsie',name:'Épilepsie',symptoms:['convulsions','confusion'],probability:0.9,specialty:'neurologie'},
  {id:'parkinson',name:'Parkinson',symptoms:['tremblements','confusion','fatigue'],probability:0.75,specialty:'neurologie'},
  {id:'meningite',name:'Méningite',symptoms:['fievre','maux_tete','confusion','vomissements'],probability:0.88,specialty:'neurologie'},
  {id:'diabete2',name:'Diabète Type 2',symptoms:['soif','miction','fatigue','perte_poids','vision'],probability:0.78,specialty:'endocrinologie'},
  {id:'hyperthyroidie',name:'Hyperthyroïdie',symptoms:['tachycardie','perte_poids','anxiete','insomnie'],probability:0.8,specialty:'endocrinologie'},
  {id:'appendicite',name:'Appendicite',symptoms:['douleur_ventre','fievre','nausees','vomissements'],probability:0.87,specialty:'chirurgie'},
  {id:'gastroent',name:'Gastro-entérite',symptoms:['diarrhee','vomissements','douleur_ventre','fievre'],probability:0.9,specialty:'gastro'},
  {id:'rgo',name:'Reflux Gastro-Oesophagien',symptoms:['douleur_ventre','nausees','dysphagie'],probability:0.75,specialty:'gastro'},
  {id:'hepatite',name:'Hépatite Virale',symptoms:['jaunisse','fatigue','nausees','douleur_ventre'],probability:0.82,specialty:'gastro'},
  {id:'lithiase_renale',name:'Lithiase Rénale',symptoms:['douleur_lombaire','miction','saignement','anurie'],probability:0.85,specialty:'nephrologie'},
  {id:'insuffisance_renale',name:'Insuffisance Rénale',symptoms:['oedeme','anurie','fatigue','confusion'],probability:0.8,specialty:'nephrologie'},
  {id:'cystite',name:'Cystite / Infection Urinaire',symptoms:['miction','douleur_lombaire','fievre'],probability:0.87,specialty:'urologie'},
  {id:'conjonctivite',name:'Conjonctivite',symptoms:['vision','demangeaisons','eruption'],probability:0.85,specialty:'ophtalmologie'},
  {id:'glaucome',name:'Glaucome',symptoms:['vision','maux_tete','vertiges'],probability:0.72,specialty:'ophtalmologie'},
  {id:'otite',name:'Otite',symptoms:['fievre','maux_tete','vertiges'],probability:0.83,specialty:'orl'},
  {id:'sinusite',name:'Sinusite',symptoms:['maux_tete','fievre','enrouement','toux'],probability:0.8,specialty:'orl'},
  {id:'dermatite',name:'Dermatite Atopique',symptoms:['eruption','demangeaisons','fatigue'],probability:0.8,specialty:'dermatologie'},
  {id:'psoriasis',name:'Psoriasis',symptoms:['eruption','demangeaisons'],probability:0.77,specialty:'dermatologie'},
  {id:'fracture',name:'Fracture Osseuse',symptoms:['douleur_dos','articulations','saignement'],probability:0.9,specialty:'orthopedie'},
  {id:'arthrite',name:'Arthrite / Polyarthrite',symptoms:['articulations','oedeme','fatigue'],probability:0.78,specialty:'rhumatologie'},
  {id:'lupus',name:'Lupus Érythémateux',symptoms:['eruption','articulations','fatigue','fievre'],probability:0.72,specialty:'rhumatologie'},
  {id:'anemie',name:'Anémie',symptoms:['fatigue','vertiges','palpitations','perte_poids'],probability:0.80,specialty:'hematologie'},
  {id:'leucemie',name:'Leucémie',symptoms:['fatigue','saignement','fievre','perte_poids'],probability:0.75,specialty:'hematologie'},
  {id:'paludisme',name:'Paludisme',symptoms:['fievre','maux_tete','fatigue','vomissements'],probability:0.88,specialty:'infectiologie'},
  {id:'typhoide',name:'Fièvre Typhoïde',symptoms:['fievre','douleur_ventre','diarrhee','fatigue'],probability:0.84,specialty:'infectiologie'},
  {id:'tuberculose',name:'Tuberculose',symptoms:['toux','hemoptysie','perte_poids','fatigue','fievre'],probability:0.86,specialty:'infectiologie'},
];

const DEFAULT_USERS = [
  { id:'1', name:'Administrateur Principal', email:'admin@mediflow.com', password:'Admin@2024', role:'admin', deptId:null, isHead:false },
  { id:'2', name:'Marie-Claire Fotso', email:'reception@mediflow.com', password:'reception123', role:'staff', deptId:'reception', isHead:true },
  { id:'3', name:'Dr. Pierre Mbarga', email:'cardio@mediflow.com', password:'Cardio@123', role:'staff', deptId:'cardiologie', isHead:true },
  { id:'4', name:'Dr. Sophie Nkeng', email:'gyneco@mediflow.com', password:'Gyneco@123', role:'staff', deptId:'gynecologie', isHead:true },
  { id:'5', name:'Dr. Amadou Diallo', email:'pneumo@mediflow.com', password:'Pneumo@123', role:'staff', deptId:'pneumologie', isHead:true },
  { id:'6', name:'Dr. Jean Abena', email:'urgences@mediflow.com', password:'Urgence@123', role:'staff', deptId:'urgences', isHead:true },
  { id:'7', name:'Dr. Aissatou Ba', email:'neuro@mediflow.com', password:'Neuro@123', role:'staff', deptId:'neurologie', isHead:true },
  { id:'8', name:'Dr. Samuel Owona', email:'chimie@mediflow.com', password:'Chir@123', role:'staff', deptId:'chirurgie', isHead:true },
];

// ─── STATE ───
let G = {
  user: null,
  selectedChips: [],
};

// ─── LOCAL STORAGE HELPERS ───
const db = k => { try { return JSON.parse(localStorage.getItem('mf_'+k)||'null'); } catch(e){ return null; } };
const dbSet = (k,v) => localStorage.setItem('mf_'+k, JSON.stringify(v));

// ─── INIT ───
document.addEventListener('DOMContentLoaded', () => {
  if (!db('depts')) dbSet('depts', DEPT_REGISTRY);
  if (!db('users')) dbSet('users', DEFAULT_USERS);
  if (!db('patients')) dbSet('patients', []);
  if (!db('diseases')) dbSet('diseases', DEFAULT_DISEASES);
  if (!db('symptoms')) dbSet('symptoms', DEFAULT_SYMPTOMS);
  if (!db('loginLog')) dbSet('loginLog', []);
  if (!db('aiLog')) dbSet('aiLog', []);

  const sess = db('session');
  if (sess) { G.user = sess; renderDashboard(); }
  else renderLanding();

  lucide.createIcons();
});

// ================================================================
//  LANDING PAGE
// ================================================================
function renderLanding() {
  showPage('landing');
  const depts = db('depts') || [];
  const users = db('users') || [];
  const patients = db('patients') || [];
  const today = todayStr();

  document.getElementById('stat-depts').textContent = depts.filter(d=>d.id!=='reception').length;
  document.getElementById('stat-staff').textContent = users.filter(u=>u.role==='staff').length;
  document.getElementById('stat-today').textContent = patients.filter(p=>p.date===today).length;

  const grid = document.getElementById('depts-grid');
  const mediDepts = depts.filter(d => d.id !== 'reception');
  document.getElementById('depts-count').textContent = `${mediDepts.length} département${mediDepts.length>1?'s':''}`;

  grid.innerHTML = mediDepts.map(dept => {
    const c = COLOR_MAP[dept.color] || COLOR_MAP.blue;
    const staffCount = users.filter(u=>u.deptId===dept.id&&u.role==='staff').length;
    return `
    <div onclick="openLogin('${dept.id}')" class="dept-card" style="--dept-color:${c.hex}">
      <div class="dept-card-symbol ${c.bg}">
        <span class="dept-card-symbol-emoji">${dept.emoji||'🏥'}</span>
        <div class="dept-card-icon ${c.bg}">
          <i data-lucide="${dept.icon}" class="w-3 h-3 ${c.text}"></i>
        </div>
      </div>
      <div class="dept-card-name">${dept.name}</div>
      <div class="dept-card-sub">${staffCount} membre${staffCount!==1?'s':''}</div>
      <div class="dept-card-cta ${c.text}">
        Connexion <i data-lucide="arrow-right" class="w-3 h-3"></i>
      </div>
    </div>`;
  }).join('');

  lucide.createIcons();
}

// ================================================================
//  AUTH
// ================================================================
function openLogin(deptId) {
  const depts = db('depts') || [];
  document.getElementById('login-dept-id').value = deptId;
  document.getElementById('login-email').value = '';
  document.getElementById('login-password').value = '';

  let deptName, deptEmoji, color;
  if (deptId === 'admin') {
    deptName = 'Administrateur Système'; deptEmoji = '🛡️'; color = '#7c3aed';
  } else if (deptId === 'reception') {
    deptName = 'Réception'; deptEmoji = '🏥'; color = '#2563eb';
  } else {
    const dept = depts.find(d=>d.id===deptId);
    deptName = dept ? dept.name : deptId;
    deptEmoji = dept ? (dept.emoji||'🏥') : '🏥';
    const c = dept ? COLOR_MAP[dept.color] : COLOR_MAP.blue;
    color = c ? c.hex : '#0891b2';
  }

  document.getElementById('modal-dept-name').textContent = deptName;
  document.getElementById('modal-title').textContent = `Connexion — ${deptName}`;
  document.getElementById('modal-dept-icon').innerHTML = `
    <div style="width:64px;height:64px;border-radius:16px;background:${color}22;display:flex;align-items:center;justify-content:center;font-size:32px">${deptEmoji}</div>`;

  document.getElementById('login-modal').classList.remove('hidden');
  lucide.createIcons();
  setTimeout(() => document.getElementById('login-email').focus(), 120);
}

function closeLogin() {
  document.getElementById('login-modal').classList.add('hidden');
}

function doLogin(e) {
  e.preventDefault();
  const deptId = document.getElementById('login-dept-id').value;
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const users = db('users') || [];

  const log = db('loginLog') || [];
  let user;

  if (deptId === 'admin') {
    user = users.find(u => u.role==='admin' && u.email===email && u.password===password);
  } else {
    user = users.find(u => u.deptId===deptId && u.email===email && u.password===password && u.role==='staff');
  }

  log.unshift({ email, timestamp: new Date().toISOString(), success: !!user });
  dbSet('loginLog', log.slice(0, 500));

  if (user) {
    G.user = user;
    dbSet('session', user);
    closeLogin();
    renderDashboard();
    toast(`Bienvenue, ${user.name} !`, 'success');
  } else {
    toast('Email ou mot de passe incorrect.', 'error');
    document.getElementById('login-password').value = '';
  }
}

function logout() {
  G.user = null;
  G.selectedChips = [];
  dbSet('session', null);
  document.getElementById('nav-user').classList.add('hidden');
  document.getElementById('nav-dept-badge').classList.add('hidden');
  renderLanding();
}

// ================================================================
//  DASHBOARD ROUTER
// ================================================================
function renderDashboard() {
  const u = G.user;
  if (!u) { renderLanding(); return; }

  document.getElementById('nav-user').classList.remove('hidden');
  document.getElementById('nav-user-name').textContent = u.name;

  if (u.role === 'admin') {
    document.getElementById('nav-user-role').textContent = 'Administrateur Système';
    document.getElementById('nav-dept-badge').classList.add('hidden');
    renderAdminDash();
  } else if (u.deptId === 'reception') {
    const badge = document.getElementById('nav-dept-badge');
    badge.textContent = u.isHead ? '⭐ Chef Réception' : 'Réception';
    badge.classList.remove('hidden');
    document.getElementById('nav-user-role').textContent = 'Réception';
    renderReceptionDash();
  } else {
    const depts = db('depts') || [];
    const dept = depts.find(d=>d.id===u.deptId);
    const badge = document.getElementById('nav-dept-badge');
    badge.textContent = u.isHead ? '⭐ Chef de Département' : 'Personnel Médical';
    badge.classList.remove('hidden');
    document.getElementById('nav-user-role').textContent = dept ? dept.name : '';
    renderDeptDash();
  }
}

// ================================================================
//  ADMIN DASHBOARD
// ================================================================
function renderAdminDash() {
  showPage('admin');
  renderAdminDeptsList();
  renderStaffTable();
  renderLoginLog();
  renderAILog();
  populateDeptSelect('new-staff-dept', false);
  lucide.createIcons();
}

function showAdminTab(tabId, btn) {
  ['depts','staff','logins','ai-log'].forEach(t => {
    document.getElementById(`admin-tab-${t}`).classList.add('hidden');
  });
  document.getElementById(`admin-tab-${tabId}`).classList.remove('hidden');
  document.querySelectorAll('#page-admin .tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

function renderAdminDeptsList() {
  const depts = db('depts') || [];
  const users = db('users') || [];
  const el = document.getElementById('admin-depts-list');
  el.innerHTML = depts.map(dept => {
    const c = COLOR_MAP[dept.color] || COLOR_MAP.blue;
    const staffCount = users.filter(u=>u.deptId===dept.id&&u.role==='staff').length;
    const head = users.find(u=>u.deptId===dept.id&&u.isHead);
    return `
    <div class="dept-admin-row">
      <div class="dept-admin-icon" style="background:${c.hex}20">
        <span style="font-size:20px">${dept.emoji||'🏥'}</span>
      </div>
      <div class="dept-admin-info">
        <div class="dept-admin-name">${dept.name}</div>
        <div class="dept-admin-meta">
          ${staffCount} membre${staffCount!==1?'s':''} · 
          Chef: ${head ? `<strong>${head.name}</strong>` : '<span style="color:#f59e0b">Non défini</span>'}
        </div>
      </div>
      ${!dept.isDefault ? `
        <button onclick="deleteDept('${dept.id}')" class="btn-icon-del">
          <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>` : '<span style="font-size:11px;color:#94a3b8;font-style:italic">Défaut</span>'}
    </div>`;
  }).join('');
  lucide.createIcons();
}

function addDepartment(e) {
  e.preventDefault();
  const depts = db('depts') || [];
  const name = document.getElementById('new-dept-name').value.trim();
  const icon = document.getElementById('new-dept-icon').value;
  const color = document.getElementById('new-dept-color').value;
  const id = name.toLowerCase().normalize('NFD').replace(/\p{Mn}/gu,'').replace(/\s+/g,'_').replace(/[^a-z0-9_]/g,'');
  const iconToEmoji = { 'stethoscope':'🩺','heart-pulse':'❤️','brain':'🧠','eye':'👁️','bone':'🦴','baby':'👶','wind':'🫁','droplets':'💧','flask-conical':'🧪','scan':'🔍','scissors':'✂️','activity':'📈','zap':'⚡','smile':'😁','ear':'👂','syringe':'💉','pill':'💊','bed':'🛏️','microscope':'🔬','thermometer':'🌡️','shield':'🛡️','dna':'🧬' };

  if (depts.find(d=>d.id===id)) { toast('Ce département existe déjà.', 'error'); return; }
  const c = COLOR_MAP[color] || COLOR_MAP.blue;
  depts.push({ id, name, icon, emoji: iconToEmoji[icon]||'🏥', color, gradient:`${c.hex},${c.hex}`, isDefault:false });
  dbSet('depts', depts);
  e.target.reset();
  renderAdminDeptsList();
  populateDeptSelect('new-staff-dept', false);
  toast(`Département "${name}" créé !`, 'success');
  lucide.createIcons();
}

function deleteDept(id) {
  if (!confirm('Supprimer ce département ? Les membres associés seront désaffectés.')) return;
  let depts = db('depts') || [];
  let users = db('users') || [];
  depts = depts.filter(d=>d.id!==id);
  users = users.map(u => u.deptId===id ? {...u, deptId:null} : u);
  dbSet('depts', depts);
  dbSet('users', users);
  renderAdminDeptsList();
  renderStaffTable();
  toast('Département supprimé.', 'success');
}

function renderStaffTable(filter='') {
  let users = db('users') || [];
  const depts = db('depts') || [];
  if (filter) {
    const f = filter.toLowerCase();
    users = users.filter(u => u.name.toLowerCase().includes(f) || u.email.toLowerCase().includes(f));
  }
  const tbody = document.getElementById('staff-tbody');
  tbody.innerHTML = users.map(u => {
    const dept = depts.find(d=>d.id===u.deptId);
    const roleHtml = u.role==='admin' ? '<span class="badge badge-admin">Admin</span>' :
                     u.isHead ? '<span class="badge badge-head">Chef</span>' :
                     '<span class="badge badge-staff">Personnel</span>';
    return `
    <tr>
      <td><strong>${u.name}</strong></td>
      <td><span style="font-family:monospace;font-size:12px">${u.email}</span></td>
      <td><code style="background:#f1f5f9;padding:2px 8px;border-radius:6px;font-size:12px">${u.password}</code></td>
      <td>${dept ? `<span style="font-size:13px">${dept.emoji||''} ${dept.name}</span>` : '<span style="color:#94a3b8">—</span>'}</td>
      <td>${roleHtml}</td>
      <td>${u.id!=='1' ? `<button onclick="deleteStaff('${u.id}')" class="btn-icon-del"><i data-lucide="trash-2" class="w-4 h-4"></i></button>` : '<span style="color:#94a3b8;font-size:11px">Protégé</span>'}</td>
    </tr>`;
  }).join('');
  lucide.createIcons();
}

function filterStaff() {
  renderStaffTable(document.getElementById('staff-search').value);
}

function addStaff(e) {
  e.preventDefault();
  const users = db('users') || [];
  const email = document.getElementById('new-staff-email').value.trim();
  if (users.find(u=>u.email===email)) { toast('Cet email est déjà utilisé.', 'error'); return; }
  const deptId = document.getElementById('new-staff-dept').value;
  const isHead = document.getElementById('new-staff-head').checked;
  if (isHead && deptId) {
    users.forEach(u => { if (u.deptId===deptId && u.isHead) u.isHead = false; });
  }
  users.push({
    id: Date.now().toString(),
    name: document.getElementById('new-staff-name').value.trim(),
    email,
    password: document.getElementById('new-staff-pass').value,
    role: 'staff', deptId: deptId||null, isHead,
  });
  dbSet('users', users);
  e.target.reset();
  renderStaffTable();
  renderAdminDeptsList();
  toast('Personnel ajouté avec succès.', 'success');
  lucide.createIcons();
}

function deleteStaff(id) {
  if (!confirm('Retirer ce membre du personnel ?')) return;
  let users = db('users') || [];
  users = users.filter(u=>u.id!==id);
  dbSet('users', users);
  renderStaffTable();
  renderAdminDeptsList();
  toast('Personnel retiré.', 'success');
}

function renderLoginLog() {
  const log = (db('loginLog')||[]).slice(0, 300);
  const tbody = document.getElementById('logins-tbody');
  if (!log.length) {
    tbody.innerHTML = '<tr><td colspan="3" style="text-align:center;color:#94a3b8;padding:24px">Aucun historique de connexion</td></tr>';
    return;
  }
  tbody.innerHTML = log.map(l => `
    <tr>
      <td><span style="font-family:monospace;font-size:12px">${l.email}</span></td>
      <td style="font-size:13px;color:#64748b">${formatDateTime(l.timestamp)}</td>
      <td>${l.success ? '<span class="badge badge-success">✓ Succès</span>' : '<span class="badge badge-fail">✗ Échec</span>'}</td>
    </tr>`).join('');
}

function clearLoginHistory() {
  if (!confirm('Vider l\'historique des connexions ?')) return;
  dbSet('loginLog', []);
  renderLoginLog();
  toast('Historique vidé.', 'success');
}

function renderAILog() {
  const log = (db('aiLog')||[]).slice(0, 300);
  const depts = db('depts') || [];
  const tbody = document.getElementById('ai-log-tbody');
  if (!log.length) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#94a3b8;padding:24px">Aucune consultation IA enregistrée</td></tr>';
    return;
  }
  tbody.innerHTML = log.map(l => {
    const dept = depts.find(d=>d.id===l.deptId);
    const top = l.results && l.results[0] ? `${l.results[0].name} (${l.results[0].prob}%)` : '—';
    return `
    <tr>
      <td><strong>${l.userName}</strong></td>
      <td style="font-family:monospace;font-size:12px">${l.userEmail}</td>
      <td>${dept ? `${dept.emoji||''} ${dept.name}` : '—'}</td>
      <td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;color:#64748b">${l.query||'—'}</td>
      <td style="font-weight:700;color:#0d9488">${top}</td>
      <td style="font-size:12px;color:#94a3b8">${formatDateTime(l.timestamp)}</td>
    </tr>`;
  }).join('');
}

// ================================================================
//  RECEPTION DASHBOARD
// ================================================================
function renderReceptionDash() {
  showPage('reception');
  populateDeptSelect('p-dept', true);
  updateRecStats();
  renderRecPatients();
  lucide.createIcons();
}

function registerPatient(e) {
  e.preventDefault();
  const patients = db('patients') || [];
  const deptId = document.getElementById('p-dept').value;
  const patient = {
    id: Date.now().toString(),
    prenom: document.getElementById('p-prenom').value.trim(),
    nom: document.getElementById('p-nom').value.trim(),
    age: parseInt(document.getElementById('p-age').value),
    genre: document.getElementById('p-genre').value,
    telephone: document.getElementById('p-tel').value.trim(),
    motif: document.getElementById('p-motif').value.trim(),
    deptId,
    date: todayStr(),
    registeredAt: new Date().toISOString(),
    registeredBy: G.user.email,
    status: 'waiting',
  };
  patients.push(patient);
  dbSet('patients', patients);
  e.target.reset();
  updateRecStats();
  renderRecPatients();
  const dept = (db('depts')||[]).find(d=>d.id===deptId);
  toast(`Patient enregistré → ${dept ? dept.emoji+' '+dept.name : 'département'}`, 'success');
}

function updateRecStats() {
  const patients = db('patients') || [];
  const today = todayStr();
  const todayPats = patients.filter(p=>p.date===today);
  document.getElementById('rec-total').textContent = todayPats.length;
  document.getElementById('rec-waiting').textContent = todayPats.filter(p=>p.status==='waiting').length;
  document.getElementById('rec-consult').textContent = todayPats.filter(p=>p.status==='in_consultation').length;
  document.getElementById('rec-done').textContent = todayPats.filter(p=>p.status==='done').length;
}

function renderRecPatients(search='') {
  const patients = db('patients') || [];
  const depts = db('depts') || [];
  const today = todayStr();
  let list = patients.filter(p=>p.date===today);
  if (search) {
    const s = search.toLowerCase();
    list = list.filter(p => `${p.prenom} ${p.nom}`.toLowerCase().includes(s) || p.motif.toLowerCase().includes(s));
  }
  list.sort((a,b) => new Date(b.registeredAt)-new Date(a.registeredAt));

  const el = document.getElementById('rec-patients-list');
  if (!list.length) {
    el.innerHTML = `<div style="text-align:center;padding:40px 0;color:#94a3b8">
      <div style="font-size:40px;margin-bottom:10px">🏥</div>
      <div style="font-size:14px">Aucun patient enregistré aujourd'hui</div>
    </div>`;
    return;
  }
  el.innerHTML = list.map(p => buildPatientCard(p, depts)).join('');
  lucide.createIcons();
}

function filterReceptionPatients(val) { renderRecPatients(val); }

function exportReceptionExcel() {
  const patients = db('patients') || [];
  const depts = db('depts') || [];
  const today = todayStr();
  const data = patients.filter(p=>p.date===today).map(p => {
    const dept = depts.find(d=>d.id===p.deptId);
    return {
      'Prénom': p.prenom, 'Nom': p.nom, 'Âge': p.age,
      'Genre': p.genre==='M'?'Masculin':'Féminin',
      'Téléphone': p.telephone||'', 'Motif': p.motif,
      'Département': dept ? dept.name : '—',
      'Statut': statusLabel(p.status),
      'Enregistré à': formatDateTime(p.registeredAt),
    };
  });
  exportToExcel(data, `Reception_${today}`);
}

// ================================================================
//  DEPARTMENT DASHBOARD
// ================================================================
function renderDeptDash() {
  const u = G.user;
  const depts = db('depts') || [];
  const dept = depts.find(d=>d.id===u.deptId);
  if (!dept) { toast('Département introuvable.','error'); logout(); return; }

  showPage('dept');
  const c = COLOR_MAP[dept.color] || COLOR_MAP.blue;

  // Hero
  document.getElementById('dept-hero-bg').style.background = `linear-gradient(135deg, ${dept.gradient || c.hex+','+c.hex})`;
  document.getElementById('dept-hero-name').textContent = dept.name;
  document.getElementById('dept-hero-symbol').innerHTML = dept.emoji || '🏥';
  document.getElementById('dept-hero-role').textContent = u.isHead ? '⭐ Chef de Département' : `Personnel médical · ${dept.name}`;

  // AI tab visibility (not reception)
  document.getElementById('btn-ai-tab').classList.toggle('hidden', dept.id==='reception');
  // Mgmt tab: head only, not reception
  document.getElementById('btn-mgmt-tab').classList.toggle('hidden', !u.isHead || dept.id==='reception');

  // Reset to first tab
  const firstTabBtn = document.querySelector('#page-dept .tab-nav .tab-btn:not(.hidden)');
  document.querySelectorAll('#page-dept .tab-body').forEach(t=>t.classList.add('hidden'));
  document.querySelectorAll('#page-dept .tab-nav .tab-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('dept-tab-patients').classList.remove('hidden');
  if (firstTabBtn) firstTabBtn.classList.add('active');

  renderDeptPatients();
  if (dept.id !== 'reception') {
    setupAIChat();
    updateAITodayCount();
  }
  if (u.isHead && dept.id !== 'reception') {
    renderDiseasesList();
    renderSymptomsList();
    populateDeptSelect('new-dis-dept', false);
  }

  const savedKey = db('apiKey') || '';
  document.getElementById('api-key-input').value = savedKey;

  lucide.createIcons();
}

function showDeptTab(tabId, btn) {
  document.querySelectorAll('#page-dept .tab-body').forEach(t=>t.classList.add('hidden'));
  document.getElementById(`dept-tab-${tabId}`).classList.remove('hidden');
  document.querySelectorAll('#page-dept .tab-nav .tab-btn').forEach(b=>b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  if (tabId === 'ai') updateAITodayCount();
}

function renderDeptPatients() {
  const u = G.user;
  const patients = db('patients') || [];
  const depts = db('depts') || [];
  const today = todayStr();
  const filterVal = document.getElementById('dept-filter')?.value || 'all';

  let list = patients.filter(p=>p.deptId===u.deptId&&p.date===today);
  document.getElementById('dept-stat-total').textContent = list.length;
  document.getElementById('dept-stat-wait').textContent = list.filter(p=>p.status==='waiting').length;
  document.getElementById('dept-stat-consult').textContent = list.filter(p=>p.status==='in_consultation').length;
  document.getElementById('dept-stat-done').textContent = list.filter(p=>p.status==='done').length;

  if (filterVal !== 'all') list = list.filter(p=>p.status===filterVal);
  list.sort((a,b)=>new Date(a.registeredAt)-new Date(b.registeredAt));

  const el = document.getElementById('dept-patients-list');
  if (!list.length) {
    el.innerHTML = `<div style="text-align:center;padding:40px 0;color:#94a3b8">
      <div style="font-size:40px;margin-bottom:10px">👥</div>
      <div style="font-size:14px">Aucun patient dans ce département aujourd'hui</div>
    </div>`;
    lucide.createIcons();
    return;
  }
  el.innerHTML = list.map(p => buildPatientCardDept(p)).join('');
  lucide.createIcons();
}

function buildPatientCard(p, depts) {
  const dept = depts.find(d=>d.id===p.deptId);
  const c = dept ? (COLOR_MAP[dept.color]||COLOR_MAP.blue) : COLOR_MAP.blue;
  const statusBadge = `<span class="badge badge-${p.status==='waiting'?'waiting':p.status==='in_consultation'?'consult':'done'}">${statusLabel(p.status)}</span>`;
  const initials = (p.prenom[0]||'')+(p.nom[0]||'');
  return `
  <div class="patient-card" onclick="showPatientModal('${p.id}')">
    <div class="patient-avatar" style="background:${c.hex}20;color:${c.hex}">${initials}</div>
    <div class="patient-info">
      <div class="patient-name">${p.prenom} ${p.nom}</div>
      <div class="patient-meta">${p.age} ans · ${p.genre==='M'?'M':'F'} · ${formatTime(p.registeredAt)}</div>
      <div class="patient-motif">${p.motif}</div>
    </div>
    <div class="patient-badges">
      ${dept ? `<span style="font-size:11px;font-weight:600;padding:2px 8px;border-radius:99px;background:${c.hex}18;color:${c.hex}">${dept.emoji||''} ${dept.name}</span>` : ''}
      ${statusBadge}
    </div>
  </div>`;
}

function buildPatientCardDept(p) {
  const statusBadge = `<span class="badge badge-${p.status==='waiting'?'waiting':p.status==='in_consultation'?'consult':'done'}">${statusLabel(p.status)}</span>`;
  const initials = (p.prenom[0]||'')+(p.nom[0]||'');
  const actionBtn = p.status==='waiting' 
    ? `<button onclick="setStatus('${p.id}','in_consultation');event.stopPropagation()" class="btn-sm-teal">Recevoir</button>`
    : p.status==='in_consultation'
    ? `<button onclick="setStatus('${p.id}','done');event.stopPropagation()" class="btn-sm-green">Terminer</button>`
    : '';
  return `
  <div class="patient-card">
    <div class="patient-avatar" style="background:#ccfbf1;color:#0d9488">${initials}</div>
    <div class="patient-info">
      <div class="patient-name">${p.prenom} ${p.nom}</div>
      <div class="patient-meta">${p.age} ans · ${p.genre==='M'?'M':'F'} · Arrivée ${formatTime(p.registeredAt)}</div>
      <div class="patient-motif">${p.motif}</div>
    </div>
    <div class="patient-badges">
      ${statusBadge}
      ${actionBtn}
    </div>
  </div>`;
}

function setStatus(patientId, status) {
  let patients = db('patients') || [];
  patients = patients.map(p => p.id===patientId ? {...p, status} : p);
  dbSet('patients', patients);
  renderDeptPatients();
  toast(status==='in_consultation' ? 'Patient reçu en consultation.' : 'Consultation terminée.', 'success');
}

function exportDeptExcel() {
  const u = G.user;
  const patients = db('patients') || [];
  const depts = db('depts') || [];
  const dept = depts.find(d=>d.id===u.deptId);
  const today = todayStr();
  const data = patients.filter(p=>p.deptId===u.deptId&&p.date===today).map(p => ({
    'Prénom': p.prenom, 'Nom': p.nom, 'Âge': p.age,
    'Genre': p.genre==='M'?'Masculin':'Féminin',
    'Téléphone': p.telephone||'', 'Motif': p.motif,
    'Statut': statusLabel(p.status),
    'Arrivée': formatDateTime(p.registeredAt),
  }));
  exportToExcel(data, `${dept?dept.name:'Dept'}_${today}`);
}

// ================================================================
//  AI CHATBOT
// ================================================================
function setupAIChat() {
  G.selectedChips = [];
  const win = document.getElementById('ai-chat-window');
  win.innerHTML = `
    <div class="chat-welcome">
      <div class="chat-welcome-icon">
        <i data-lucide="bot" class="w-10 h-10 text-teal-500"></i>
      </div>
      <div class="chat-welcome-title">Bonjour Docteur 👨‍⚕️</div>
      <div class="chat-welcome-text">Décrivez les symptômes de votre patient en détail. L'IA analysera et proposera les diagnostics les plus probables avec leur pourcentage de compatibilité.</div>
      <div class="chat-tips">
        <span class="chat-tip">💡 Précisez l'intensité</span>
        <span class="chat-tip">⏱️ Mentionnez la durée</span>
        <span class="chat-tip">🔗 Indiquez les antécédents</span>
      </div>
    </div>`;
  lucide.createIcons();

  // Chips
  const symptoms = db('symptoms') || [];
  const chipsWrap = document.getElementById('symptom-chips');
  chipsWrap.innerHTML = symptoms.slice(0, 20).map(s =>
    `<span onclick="toggleChip('${s.id}','${s.name}',this)" class="chip">${s.name}</span>`
  ).join('');
}

function toggleChip(id, name, el) {
  if (G.selectedChips.includes(name)) {
    G.selectedChips = G.selectedChips.filter(c=>c!==name);
    el.classList.remove('active');
  } else {
    G.selectedChips.push(name);
    el.classList.add('active');
  }
}

async function sendAIMsg() {
  const inputEl = document.getElementById('ai-input');
  let text = inputEl.value.trim();
  if (G.selectedChips.length) {
    const chipStr = G.selectedChips.join(', ');
    text = text ? `${text}. Symptômes sélectionnés: ${chipStr}` : chipStr;
  }
  if (!text) { toast('Décrivez les symptômes d\'abord.', 'error'); return; }

  inputEl.value = '';
  appendMsg('doc', text);
  const typId = appendTyping();

  let results;
  const apiKey = db('apiKey');
  if (apiKey && apiKey.startsWith('sk-ant')) {
    results = await callAnthropicAPI(text, apiKey);
  } else {
    await delay(1400);
    results = diagnosisLocalEngine(text);
  }

  removeEl(typId);

  if (results && results.length) {
    appendMsg('ai', buildDiagHTML(results), true);
    // Log
    const aiLog = db('aiLog') || [];
    aiLog.unshift({
      userId: G.user.id, userName: G.user.name, userEmail: G.user.email,
      deptId: G.user.deptId, query: text,
      results: results.slice(0,3).map(r=>({name:r.name, prob:r.probability})),
      timestamp: new Date().toISOString(),
    });
    dbSet('aiLog', aiLog.slice(0,500));
    updateAITodayCount();
  } else {
    appendMsg('sys', '⚠️ Aucun diagnostic trouvé. Essayez de décrire les symptômes plus en détail ou d\'utiliser des termes médicaux précis.');
  }

  // Reset chips
  G.selectedChips = [];
  document.querySelectorAll('#symptom-chips .chip').forEach(c=>c.classList.remove('active'));
}

function buildDiagHTML(results) {
  const barColors = ['#dc2626','#ea580c','#d97706','#65a30d','#0d9488'];
  return `<div>
    <div style="font-weight:800;font-size:15px;color:#0a1f3c;margin-bottom:14px;display:flex;align-items:center;gap:8px">
      <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:linear-gradient(135deg,#14b8a6,#0891b2)"></span>
      Diagnostics probables (${results.length} résultat${results.length>1?'s':''})
    </div>
    ${results.map((r,i) => {
      const pct = r.probability;
      const barColor = barColors[i] || barColors[4];
      const pctColor = pct>=80?'#dc2626':pct>=60?'#d97706':'#64748b';
      return `
      <div style="background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;padding:14px;margin-bottom:10px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <span style="font-weight:700;font-size:15px;color:#1e293b">${r.name}</span>
          <span style="font-weight:900;font-size:17px;color:${pctColor}">${pct}%</span>
        </div>
        <div style="background:#e2e8f0;border-radius:4px;height:9px;overflow:hidden;margin-bottom:6px">
          <div style="height:100%;background:${barColor};border-radius:4px;width:${pct}%;transition:width 1.2s ease"></div>
        </div>
        ${r.specialty?`<div style="font-size:12px;color:#94a3b8">→ Spécialité: ${r.specialty}</div>`:''}
      </div>`;
    }).join('')}
    <p style="font-size:11px;color:#94a3b8;font-style:italic;margin-top:8px">⚠️ Cet outil est indicatif. Il ne remplace pas l'examen clinique du médecin.</p>
  </div>`;
}

async function callAnthropicAPI(symptoms, apiKey) {
  try {
    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 700,
        system: `Tu es un assistant médical expert africain. Analyse les symptômes et retourne UNIQUEMENT du JSON valide (pas de markdown, pas de backticks) au format:
[{"name":"Nom de la maladie","probability":85,"specialty":"Spécialité médicale concernée"},...]
Maximum 5 maladies, probabilités entre 1 et 99, ordonné par probabilité décroissante.`,
        messages: [{ role: 'user', content: `Symptômes décrits: ${symptoms}` }]
      })
    });
    const data = await resp.json();
    if (data.content && data.content[0]) {
      const raw = data.content[0].text.replace(/```json?|```/g,'').trim();
      const parsed = JSON.parse(raw);
      return parsed.map(d => ({...d, probability: Math.max(1, Math.min(99, Math.round(d.probability)))}));
    }
  } catch(err) {
    console.error('Anthropic API error:', err);
    toast('Erreur API — utilisation de la base locale.', 'error');
  }
  return diagnosisLocalEngine(symptoms);
}

function diagnosisLocalEngine(text) {
  const symptoms = db('symptoms') || [];
  const diseases = db('diseases') || [];
  const ltext = text.toLowerCase().normalize('NFD').replace(/\p{Mn}/gu,'');

  const foundSymptoms = symptoms.filter(s => {
    const sname = s.name.toLowerCase().normalize('NFD').replace(/\p{Mn}/gu,'');
    const sid = s.id.toLowerCase();
    return ltext.includes(sname) || ltext.includes(sid) ||
           sname.split(' ').some(w => w.length>3 && ltext.includes(w));
  });

  const scored = diseases.map(disease => {
    if (!disease.symptoms || !disease.symptoms.length) return null;
    const matched = disease.symptoms.filter(ds => foundSymptoms.find(fs=>fs.id===ds)).length;
    if (!matched) return null;
    const recall = matched / disease.symptoms.length;
    const precision = foundSymptoms.length ? matched / foundSymptoms.length : 0;
    const f1 = precision+recall>0 ? (2*recall*precision)/(recall+precision) : 0;
    const probability = Math.round(f1 * (disease.probability||0.8) * 100);
    return { name: disease.name, probability, specialty: disease.specialty };
  }).filter(r => r && r.probability > 5);

  return scored.sort((a,b)=>b.probability-a.probability).slice(0,5);
}

function appendMsg(type, content, isHtml=false) {
  const win = document.getElementById('ai-chat-window');
  const d = document.createElement('div');
  d.className = type==='doc' ? 'msg-doc' : type==='ai' ? 'msg-ai' : 'msg-sys';
  if (isHtml) d.innerHTML = content; else d.textContent = content;
  win.appendChild(d);
  win.scrollTop = win.scrollHeight;
  return d;
}

function appendTyping() {
  const win = document.getElementById('ai-chat-window');
  const id = 'typ_'+Date.now();
  const d = document.createElement('div');
  d.id = id; d.className = 'typing-dots';
  d.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
  win.appendChild(d);
  win.scrollTop = win.scrollHeight;
  return id;
}

function removeEl(id) { const el=document.getElementById(id); if(el) el.remove(); }

function updateAITodayCount() {
  const log = db('aiLog') || [];
  const today = todayStr();
  const u = G.user;
  const count = log.filter(l => l.deptId===u.deptId && l.timestamp && l.timestamp.startsWith(today)).length;
  const el = document.getElementById('ai-today-count');
  if (el) el.textContent = count;
}

function saveApiKey() {
  const key = document.getElementById('api-key-input').value.trim();
  dbSet('apiKey', key);
  toast(key ? 'Clé API Anthropic enregistrée !' : 'Clé API retirée.', key ? 'success' : 'info');
}

// ================================================================
//  AI DATABASE MANAGEMENT (Chef de dept only)
// ================================================================
function renderDiseasesList() {
  const diseases = db('diseases') || [];
  const el = document.getElementById('diseases-list');
  el.innerHTML = diseases.map(d => `
    <div class="list-item">
      <div>
        <div class="list-item-name">${d.name}</div>
        <div class="list-item-sub">${d.symptoms.length} symptôme${d.symptoms.length!==1?'s':''} · ${d.specialty||'général'}</div>
      </div>
      <button onclick="removeDisease('${d.id}')" class="btn-icon-del">
        <i data-lucide="trash-2" class="w-4 h-4"></i>
      </button>
    </div>`).join('');
  lucide.createIcons();
}

function addDisease(e) {
  e.preventDefault();
  const diseases = db('diseases') || [];
  const name = document.getElementById('new-dis-name').value.trim();
  const symptomsRaw = document.getElementById('new-dis-symptoms').value.trim();
  const specialty = document.getElementById('new-dis-dept').value;
  const symptoms = symptomsRaw ? symptomsRaw.split(',').map(s=>s.trim()).filter(Boolean) : [];
  const id = name.toLowerCase().normalize('NFD').replace(/\p{Mn}/gu,'').replace(/\s+/g,'_').replace(/[^a-z0-9_]/g,'');
  if (diseases.find(d=>d.id===id)) { toast('Cette maladie existe déjà.','error'); return; }
  diseases.push({id, name, symptoms, probability:0.8, specialty});
  dbSet('diseases', diseases);
  e.target.reset();
  renderDiseasesList();
  toast(`Maladie "${name}" ajoutée à la base IA.`, 'success');
}

function removeDisease(id) {
  if (!confirm('Supprimer cette maladie de la base IA ?')) return;
  dbSet('diseases', (db('diseases')||[]).filter(d=>d.id!==id));
  renderDiseasesList();
  toast('Maladie supprimée.', 'success');
}

function renderSymptomsList() {
  const symptoms = db('symptoms') || [];
  const el = document.getElementById('symptoms-list');
  el.innerHTML = symptoms.map(s => `
    <div class="list-item">
      <div>
        <span class="list-item-name">${s.name}</span>
        <span class="list-item-sub" style="margin-left:8px">${s.id}</span>
      </div>
      <button onclick="removeSymptom('${s.id}')" class="btn-icon-del">
        <i data-lucide="trash-2" class="w-4 h-4"></i>
      </button>
    </div>`).join('');
  lucide.createIcons();
}

function addSymptom(e) {
  e.preventDefault();
  const symptoms = db('symptoms') || [];
  const name = document.getElementById('new-sym-name').value.trim();
  const id = document.getElementById('new-sym-id').value.trim().toLowerCase().replace(/\s+/g,'_');
  if (symptoms.find(s=>s.id===id)) { toast('Ce symptôme existe déjà.','error'); return; }
  symptoms.push({id, name});
  dbSet('symptoms', symptoms);
  e.target.reset();
  renderSymptomsList();
  toast(`Symptôme "${name}" ajouté.`, 'success');
}

function removeSymptom(id) {
  if (!confirm('Supprimer ce symptôme ?')) return;
  dbSet('symptoms', (db('symptoms')||[]).filter(s=>s.id!==id));
  renderSymptomsList();
  toast('Symptôme supprimé.', 'success');
}

// ================================================================
//  PATIENT MODAL
// ================================================================
function showPatientModal(id) {
  const patients = db('patients') || [];
  const depts = db('depts') || [];
  const p = patients.find(p=>p.id===id);
  if (!p) return;
  const dept = depts.find(d=>d.id===p.deptId);
  const c = dept ? (COLOR_MAP[dept.color]||COLOR_MAP.blue) : COLOR_MAP.blue;

  document.getElementById('patient-modal-body').innerHTML = `
    <div style="display:flex;align-items:center;gap:16px;padding-bottom:16px;border-bottom:1px solid #f1f5f9;margin-bottom:16px">
      <div style="width:56px;height:56px;border-radius:50%;background:${c.hex}20;color:${c.hex};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px">${p.prenom[0]}${p.nom[0]}</div>
      <div>
        <div style="font-size:18px;font-weight:700;color:#0a1f3c">${p.prenom} ${p.nom}</div>
        <div style="display:flex;gap:6px;margin-top:4px;flex-wrap:wrap">
          <span class="badge badge-staff">${p.age} ans</span>
          <span class="badge badge-reception">${p.genre==='M'?'Masculin':'Féminin'}</span>
          <span class="badge badge-${p.status==='waiting'?'waiting':p.status==='in_consultation'?'consult':'done'}">${statusLabel(p.status)}</span>
        </div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px">
      <div><div style="color:#94a3b8;font-size:11px;font-weight:700;margin-bottom:2px">TÉLÉPHONE</div>${p.telephone||'Non renseigné'}</div>
      <div><div style="color:#94a3b8;font-size:11px;font-weight:700;margin-bottom:2px">DÉPARTEMENT</div>${dept?dept.emoji+' '+dept.name:'—'}</div>
      <div style="grid-column:1/-1"><div style="color:#94a3b8;font-size:11px;font-weight:700;margin-bottom:2px">MOTIF DE CONSULTATION</div><div style="font-weight:500">${p.motif}</div></div>
      <div><div style="color:#94a3b8;font-size:11px;font-weight:700;margin-bottom:2px">ENREGISTRÉ LE</div>${formatDateTime(p.registeredAt)}</div>
      <div><div style="color:#94a3b8;font-size:11px;font-weight:700;margin-bottom:2px">PAR</div><span style="font-family:monospace;font-size:12px">${p.registeredBy}</span></div>
    </div>`;

  document.getElementById('patient-modal-actions').innerHTML = `
    <button onclick="document.getElementById('patient-modal').classList.add('hidden')" class="btn btn-ghost" style="flex:1">Fermer</button>
    ${p.status==='waiting'?`<button onclick="setStatus('${p.id}','in_consultation');document.getElementById('patient-modal').classList.add('hidden')" class="btn btn-primary" style="flex:1">Recevoir en consultation</button>`:''}
    ${p.status==='in_consultation'?`<button onclick="setStatus('${p.id}','done');document.getElementById('patient-modal').classList.add('hidden')" class="btn btn-primary" style="flex:1;background:linear-gradient(135deg,#059669,#047857)">Terminer consultation</button>`:''}`;

  document.getElementById('patient-modal').classList.remove('hidden');
  lucide.createIcons();
}

// ================================================================
//  UTILITIES
// ================================================================
function showPage(name) {
  ['landing','admin','reception','dept'].forEach(p => {
    document.getElementById(`page-${p}`).classList.add('hidden');
  });
  document.getElementById(`page-${name}`).classList.remove('hidden');
}

function populateDeptSelect(selId, excludeReception=false) {
  const depts = db('depts') || [];
  const el = document.getElementById(selId);
  if (!el) return;
  const list = excludeReception ? depts.filter(d=>d.id!=='reception') : depts;
  el.innerHTML = `<option value="">— Choisir —</option>` + 
    list.map(d=>`<option value="${d.id}">${d.emoji||''} ${d.name}</option>`).join('');
}

function exportToExcel(data, filename) {
  if (!data.length) { toast('Aucune donnée à exporter.','error'); return; }
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Données');
  XLSX.writeFile(wb, `${filename}.xlsx`);
  toast(`Export Excel téléchargé.`, 'success');
}

function statusLabel(s) {
  return s==='waiting'?'En attente':s==='in_consultation'?'En consultation':'Terminé';
}

function todayStr() { return new Date().toISOString().split('T')[0]; }

function formatDateTime(iso) {
  if (!iso) return '—';
  try { const d=new Date(iso); return d.toLocaleDateString('fr-FR')+' '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}); }
  catch { return iso; }
}

function formatTime(iso) {
  if (!iso) return '';
  try { return new Date(iso).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}); }
  catch { return ''; }
}

function delay(ms) { return new Promise(r=>setTimeout(r,ms)); }

function toast(msg, type='info') {
  const el = document.getElementById('toast');
  el.className = `toast toast-${type}`;
  const icons = {success:'✓', error:'✗', info:'ℹ'};
  el.innerHTML = `<span>${icons[type]||'ℹ'}</span> <span>${msg}</span>`;
  el.classList.remove('hidden');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add('hidden'), 3600);
}
