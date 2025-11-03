/* assets/css/style.css
   Vacant Houses — Dark blue theme
   Author: Generated for your project
*/

/* ========== Variables ========== */
:root{
  --bg:#06112a;           /* page background */
  --panel:#0b2540;        /* panels, cards */
  --muted:#9fb0c9;        /* muted text */
  --accent:#2b8aef;       /* primary accent (buttons/links) */
  --accent-2:#1976d2;     /* hover accent */
  --good:#16a34a;         /* success */
  --danger:#ef4444;       /* error */
  --glass: rgba(255,255,255,0.03);
  --card-radius:12px;
  --shadow: 0 6px 18px rgba(2,6,23,0.6);
  --max-width:1100px;
  --gap:16px;
  --text:#e6eef9;
}

/* ========== Reset & Base ========== */
*{box-sizing:border-box}
html,body{
  height:100%;
  margin:0;
  font-family:Inter, "Segoe UI", Roboto, -apple-system, "Helvetica Neue", Arial;
  background: linear-gradient(180deg, var(--bg) 0%, #021225 100%);
  color:var(--text);
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  line-height:1.45;
  padding:0;
}

/* ========== Layout Containers ========== */
.container{
  width: calc(100% - 40px);
  max-width: var(--max-width);
  margin: 36px auto;
  padding: 28px;
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
  border-radius: 16px;
  box-shadow: var(--shadow);
  border: 1px solid rgba(255,255,255,0.03);
}

/* Small centered panel (auth) */
.panel{
  background: var(--panel);
  padding: 20px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.03);
}

/* Headings */
h1, h2, h3 {
  margin: 0 0 12px 0;
  color: var(--text);
  font-weight: 600;
}
h1 { font-size: 28px; }
h2 { font-size: 22px; }
h3 { font-size: 18px; }

/* Paragraph / muted */
.p-muted {
  color: var(--muted);
  margin: 0 0 12px 0;
  font-size: 14px;
}

/* ========== Buttons ========== */
button, .btn {
  -webkit-appearance:none;
  appearance:none;
  border: none;
  background: linear-gradient(180deg, var(--accent) 0%, var(--accent-2) 100%);
  color: #fff;
  padding: 10px 14px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: transform .08s ease, box-shadow .12s ease, opacity .12s;
  box-shadow: 0 6px 14px rgba(43,138,239,0.12);
}
button:hover, .btn:hover{ transform: translateY(-2px) }
.btn-ghost {
  background: transparent;
  border: 1px solid rgba(255,255,255,0.06);
  color: var(--text);
}
.small { padding: 6px 10px; font-size: 14px }

/* ========== Forms ========== */
input, select, textarea {
  width:100%;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.04);
  color: var(--text);
  outline: none;
  transition: border-color .12s ease, box-shadow .12s ease;
  font-size: 14px;
}
input:focus, textarea:focus, select:focus{
  border-color: rgba(43,138,239,0.9);
  box-shadow: 0 6px 18px rgba(43,138,239,0.06);
}

/* Form groups */
.form-row {
  display:flex;
  gap:12px;
  align-items:center;
}
.form-col{ flex:1 }

/* Helper / errors */
.input-error { border-color: var(--danger) }
.form-hint { color: var(--muted); font-size:13px; margin-top:8px; }

/* ========== Header & Top Controls ========== */
header.app-header{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  margin-bottom:20px;
}
.header-left{ display:flex; align-items:center; gap:12px }
.brand {
  display:flex;align-items:center;gap:10px;
  font-weight:700;font-size:18px;color:var(--text);
}
.brand .logo {
  width:44px;height:44px;border-radius:9px;
  background:linear-gradient(135deg,var(--accent),var(--accent-2));
  display:inline-flex;align-items:center;justify-content:center;
  color:#fff;font-weight:700;
  box-shadow: 0 6px 14px rgba(2,6,23,0.6);
}

/* Top right / left buttons */
.top-right, .top-left {
  display:flex;gap:8px;align-items:center;
}
.account-panel {
  background: var(--glass);
  padding:10px;
  border-radius:10px;
  display:flex;
  gap:10px;
  align-items:center;
}
.account-panel img {
  width:36px;height:36px;border-radius:50%;object-fit:cover;border:2px solid rgba(255,255,255,0.06);
}

/* ========== Areas Grid ========== */
.areas {
  display:grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: var(--gap);
  margin-top: 18px;
}
.area-card {
  background: linear-gradient(180deg, rgba(255,255,255,0.015), rgba(255,255,255,0.01));
  border-radius: 12px;
  padding: 18px;
  text-align:center;
  cursor:pointer;
  transition: transform .12s ease, box-shadow .12s ease;
  border:1px solid rgba(255,255,255,0.03);
}
.area-card:hover { transform: translateY(-6px); box-shadow: 0 14px 28px rgba(2,6,23,0.5) }
.area-card h3{ margin:6px 0 0 0; font-size:16px }
.area-sub { color:var(--muted); font-size:13px }

/* ========== Houses List ========== */
.houses-grid {
  display:grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 18px;
  margin-top: 20px;
}
.house-card {
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
  border-radius: 12px;
  overflow:hidden;
  border:1px solid rgba(255,255,255,0.03);
  transition: transform .12s ease, box-shadow .12s ease;
  box-shadow: 0 6px 18px rgba(2,6,23,0.45);
  display:flex;
  flex-direction:column;
}
.house-card:hover { transform: translateY(-6px) }
.house-image {
  width:100%;
  height:160px;
  object-fit:cover;
  display:block;
  background: linear-gradient(180deg,#0c2340,#042033);
}
.house-body {
  padding:12px 14px;
  display:flex;
  flex-direction:column;
  gap:8px;
}
.house-title { font-weight:600; font-size:15px; }
.house-price { color: var(--accent); font-weight:700; font-size:15px; }
.house-meta { color:var(--muted); font-size:13px }

/* Price button */
.price-btn {
  margin-top:8px;
  align-self:flex-start;
  padding:8px 10px;
  border-radius:10px;
  background: transparent;
  border:1px solid rgba(43,138,239,0.18);
  color:var(--accent);
  cursor:pointer;
}

/* ========== Payment Modal ========== */
.modal-backdrop {
  position:fixed;
  inset:0;
  background: rgba(0,0,0,0.6);
  display:flex;
  align-items:center;
  justify-content:center;
  z-index:60;
}
.modal {
  width: 420px;
  max-width: calc(100% - 36px);
  background: var(--panel);
  border-radius: 12px;
  padding: 18px;
  box-shadow: var(--shadow);
  border: 1px solid rgba(255,255,255,0.03);
}
.modal h3 { margin-top:0 }
.modal .row { display:flex; gap:10px; margin-top:10px; }
.modal .actions { display:flex; gap:10px; justify-content:flex-end; margin-top:18px; }

/* ========== Account/Profile Drawer ========== */
.drawer {
  position:fixed;
  right:18
