
import { useState } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const C = {
  bg: "#0F1117",
  surface: "#161B27",
  card: "#1C2333",
  border: "#242D3D",
  borderLight: "#2D3748",
  primary: "#3B82F6",
  primaryDark: "#1D4ED8",
  primaryGlow: "rgba(59,130,246,0.15)",
  emerald: "#10B981",
  emeraldGlow: "rgba(16,185,129,0.15)",
  amber: "#F59E0B",
  amberGlow: "rgba(245,158,11,0.15)",
  red: "#EF4444",
  redGlow: "rgba(239,68,68,0.15)",
  purple: "#8B5CF6",
  purpleGlow: "rgba(139,92,246,0.15)",
  cyan: "#06B6D4",
  cyanGlow: "rgba(6,182,212,0.15)",
  text: "#F1F5F9",
  textMid: "#94A3B8",
  textSoft: "#475569",
  white: "#FFFFFF",
};

// ─── NAV ─────────────────────────────────────────────────────────────────────
const NAV = [
  { id: "overview",       label: "Command Center",    icon: "◈",  badge: null },
  { id: "doctors",        label: "Doctor Management", icon: "🩺", badge: "24" },
  { id: "kyc",            label: "KYC & Verification",icon: "🔍", badge: "7" },
  { id: "licenses",       label: "License Registry",  icon: "📜", badge: "3" },
  { id: "patients",       label: "Patient Management",icon: "👤", badge: null },
  { id: "consultations",  label: "Consultations",     icon: "💬", badge: "11" },
  { id: "webex",          label: "Webex Sessions",    icon: "📹", badge: null },
  { id: "prescriptions",  label: "Prescriptions",     icon: "💊", badge: "4" },
  { id: "payments",       label: "Payments & Subs",   icon: "💳", badge: null },
  { id: "payouts",        label: "Doctor Payouts",    icon: "💰", badge: "6" },
  { id: "settings",       label: "Platform Settings", icon: "⚙",  badge: null },
  { id: "audit",          label: "Audit Logs",        icon: "🔒", badge: null },
];

// ─── SHARED COMPONENTS ───────────────────────────────────────────────────────
function Badge({ text, color, bg, dot }) {
  return (
    <span style={{ background: bg, color, fontSize: 11, fontWeight: 700, padding: "3px 9px", borderRadius: 20, letterSpacing: "0.02em", display: "inline-flex", alignItems: "center", gap: 5 }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: "50%", background: color, display: "inline-block" }} />}
      {text}
    </span>
  );
}

function KpiCard({ label, value, icon, delta, accent }) {
  return (
    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 20px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: 80, borderRadius: "0 12px 0 80px", background: accent + "18" }} />
      <div style={{ fontSize: 22, marginBottom: 8 }}>{icon}</div>
      <div style={{ fontSize: 26, fontWeight: 800, color: C.text, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 11, color: C.textMid, marginTop: 4, fontWeight: 500 }}>{label}</div>
      {delta && <div style={{ fontSize: 11, color: C.emerald, marginTop: 6, fontWeight: 600 }}>{delta}</div>}
    </div>
  );
}

function Pill({ text, color, bg }) {
  return <span style={{ background: bg, color, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 6, letterSpacing: "0.02em" }}>{text}</span>;
}

function SectionHeader({ title, sub, action }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22 }}>
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: 0 }}>{title}</h1>
        {sub && <p style={{ fontSize: 13, color: C.textMid, margin: "4px 0 0" }}>{sub}</p>}
      </div>
      {action}
    </div>
  );
}

function Table({ cols, rows, renderRow }) {
  return (
    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: cols, padding: "10px 20px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        {Array.isArray(cols) ? cols.map((c, i) => <div key={i} style={{ fontSize: 10, fontWeight: 700, color: C.textSoft, textTransform: "uppercase", letterSpacing: "0.08em" }}>{c}</div>) : null}
      </div>
      {rows.map((row, i) => (
        <div key={i} style={{ borderBottom: i < rows.length - 1 ? `1px solid ${C.border}` : "none", padding: "14px 20px", display: "grid", gridTemplateColumns: cols, alignItems: "center" }}>
          {renderRow(row)}
        </div>
      ))}
    </div>
  );
}

function Btn({ children, color = C.primary, bg, onClick, small }) {
  const p = small ? "6px 12px" : "9px 16px";
  const fs = small ? 11 : 12;
  return (
    <button onClick={onClick} style={{ background: bg || color + "22", color, border: `1px solid ${color}44`, borderRadius: 7, padding: p, fontSize: fs, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>
      {children}
    </button>
  );
}

// ─── EVENT STREAM DATA ────────────────────────────────────────────────────────
const EVENTS = [
  { type: "prescription_failed", msg: "Rx for Tom S. marked needs_manual_review — DoseSpot timeout", time: "2m ago", color: C.red },
  { type: "kyc_approved", msg: "Dr. Yemi Afolabi KYC approved by Admin", time: "5m ago", color: C.emerald },
  { type: "webex_started", msg: "Webex session started: Dr. Okafor ↔ Sarah M.", time: "9m ago", color: C.cyan },
  { type: "triage_complete", msg: "AI triage complete: Amina K. — Critical severity flagged", time: "11m ago", color: C.red },
  { type: "doctor_assigned", msg: "Dr. Nwachukwu assigned to consultation C009", time: "14m ago", color: C.primary },
  { type: "license_expiring", msg: "Dr. Okafor CA license expires in 30 days", time: "18m ago", color: C.amber },
  { type: "patient_onboarded", msg: "New patient onboarded: Grace T. — Texas", time: "22m ago", color: C.emerald },
  { type: "sub_paid", msg: "Subscription renewed: John D. — $19.99 Active plan", time: "31m ago", color: C.purple },
  { type: "rx_sent", msg: "Prescription sent: Carlos R. — Hydrocortisone 1% Cream", time: "45m ago", color: C.emerald },
  { type: "login_attempt", msg: "Failed login attempt: admin@whatsappmd.com — 192.168.1.4", time: "1h ago", color: C.amber },
];

const DOCTORS = [
  { id: "D001", name: "Dr. David Okafor", specialty: "General Practice", state: "Texas", kyc: "approved", license: "active", availability: "available", consultations: 148, earnings: "$2,840", npi: "1234567890" },
  { id: "D002", name: "Dr. Yemi Afolabi", specialty: "Internal Medicine", state: "California", kyc: "approved", license: "expiring_soon", availability: "available", consultations: 92, earnings: "$1,620", npi: "9876543210" },
  { id: "D003", name: "Dr. Ife Nwachukwu", specialty: "Pediatrics", state: "New York", kyc: "pending", license: "pending_review", availability: "off_duty", consultations: 0, earnings: "$0", npi: "1122334455" },
  { id: "D004", name: "Dr. James Briggs", specialty: "Dermatology", state: "Florida", kyc: "approved", license: "active", availability: "busy", consultations: 204, earnings: "$4,100", npi: "5544332211" },
  { id: "D005", name: "Dr. Cora Ellis", specialty: "Psychiatry", state: "Ohio", kyc: "correction_required", license: "expired", availability: "off_duty", consultations: 31, earnings: "$560", npi: "6677889900" },
];

const KYC_QUEUE = [
  { id: "K001", doctor: "Dr. Ife Nwachukwu", submitted: "Today, 9:00 AM", items: ["Gov ID ✓", "Medical License ✓", "Degree ✓", "NPI ✓", "DEA ⏳"], status: "pending" },
  { id: "K002", doctor: "Dr. Cora Ellis", submitted: "May 17", items: ["Gov ID ✓", "Medical License ✗ (expired)", "Degree ✓"], status: "correction_required" },
  { id: "K003", doctor: "Dr. Musa Bello", submitted: "May 18", items: ["Gov ID ✓", "Medical License ✓", "Degree ✓", "NPI ✓", "DEA ✓"], status: "under_review" },
  { id: "K004", doctor: "Dr. Priya Nair", submitted: "May 19", items: ["Gov ID ✓", "Medical License ✓", "Degree ✓", "NPI ✓"], status: "pending" },
];

const LICENSES = [
  { doctor: "Dr. David Okafor", state: "California", number: "CA-88732", expires: "Jun 30, 2025", board: "MBC", status: "expiring_soon" },
  { doctor: "Dr. Cora Ellis", state: "Ohio", number: "OH-3310-Z", expires: "Jan 12, 2025", board: "OSMB", status: "expired" },
  { doctor: "Dr. Yemi Afolabi", state: "Texas", number: "TX-1190-B", expires: "Nov 2026", board: "TMB", status: "pending_review" },
  { doctor: "Dr. James Briggs", state: "Florida", number: "FL-2291-A", expires: "Feb 2027", board: "FLMA", status: "active" },
  { doctor: "Dr. Ife Nwachukwu", state: "New York", number: "NY-4412-B", expires: "Mar 2027", board: "NYSOP", status: "pending_review" },
];

const PATIENTS = [
  { id: "P001", name: "John D.", phone: "+1 (512) 555-0111", state: "Texas", sub: "active", consults: 4, dob: "Mar 12, 1993", consent: "signed" },
  { id: "P002", name: "Sarah M.", phone: "+1 (213) 555-0198", state: "California", sub: "active", consults: 2, dob: "Aug 5, 1980", consent: "signed" },
  { id: "P003", name: "Carlos R.", phone: "+1 (305) 555-0147", state: "Florida", sub: "active", consults: 7, dob: "Jun 22, 1997", consent: "signed" },
  { id: "P004", name: "Amina K.", phone: "+1 (718) 555-0164", state: "New York", sub: "trial", consults: 1, dob: "Sep 1, 1964", consent: "signed" },
  { id: "P005", name: "Brian T.", phone: "+1 (512) 555-0133", state: "Texas", sub: "past_due", consults: 3, dob: "Nov 14, 1987", consent: "signed" },
];

const CONSULTATIONS = [
  { id: "C001", patient: "John D.", doctor: "Dr. Okafor", severity: "Moderate", status: "awaiting_doctor", region: "Texas", started: "12m ago" },
  { id: "C002", patient: "Sarah M.", doctor: "Dr. Okafor", severity: "High", status: "in_progress", region: "California", started: "4m ago" },
  { id: "C003", patient: "Amina K.", doctor: "Unassigned", severity: "Critical", status: "triage_completed", region: "New York", started: "2m ago" },
  { id: "C004", patient: "Carlos R.", doctor: "Dr. Briggs", severity: "Low", status: "prescription_pending", region: "Florida", started: "34m ago" },
  { id: "C005", patient: "Brian T.", doctor: "Dr. Okafor", severity: "Moderate", status: "completed", region: "Texas", started: "1h ago" },
  { id: "C006", patient: "Grace T.", doctor: "Dr. Afolabi", severity: "Low", status: "triage_started", region: "Texas", started: "5m ago" },
];

const WEBEX_SESSIONS = [
  { id: "WX001", meeting: "WX-88234-K", doctor: "Dr. Okafor", patient: "Sarah M.", consult: "C002", status: "active", started: "9:22 AM", hostKey: "4421" },
  { id: "WX002", meeting: "WX-77112-J", doctor: "Dr. Briggs", patient: "Tom S.", consult: "C007", status: "ended", started: "8:45 AM", ended: "9:10 AM", hostKey: "8832" },
  { id: "WX003", meeting: "WX-55990-R", doctor: "Dr. Nwachukwu", patient: "Linda B.", consult: "C008", status: "ended", started: "Yesterday 3:00 PM", ended: "Yesterday 3:22 PM", hostKey: "2210" },
];

const PRESCRIPTIONS = [
  { id: "Rx001", patient: "Carlos R.", doctor: "Dr. Briggs", medication: "Hydrocortisone 1% Cream", provider: "DoseSpot", pharmacy: "CVS Miami", status: "sent", date: "Today 10:02" },
  { id: "Rx002", patient: "Tom S.", doctor: "Dr. Okafor", medication: "Lisinopril 10mg", provider: "DoseSpot", pharmacy: "Walgreens Houston", status: "needs_manual_review", date: "Yesterday" },
  { id: "Rx003", patient: "Linda B.", doctor: "Dr. Afolabi", medication: "Metformin 500mg", provider: "DrFirst", pharmacy: "Rite Aid Dallas", status: "submitted", date: "Yesterday" },
  { id: "Rx004", patient: "Brian T.", doctor: "Dr. Okafor", medication: "Amoxicillin 500mg", provider: "DoseSpot", pharmacy: "Walgreens Austin", status: "draft", date: "Today 11:30" },
  { id: "Rx005", patient: "Grace T.", doctor: "Dr. Afolabi", medication: "Azithromycin 250mg", provider: "Oystehr", pharmacy: "CVS Dallas", status: "failed", date: "Today 8:00" },
];

const PAYMENTS = [
  { patient: "John D.", plan: "$19.99 / mo", status: "active", nextRenewal: "Jun 19, 2025", method: "Stripe ···4242", since: "Jan 2025" },
  { patient: "Sarah M.", plan: "$19.99 / mo", status: "active", nextRenewal: "Jun 2, 2025", method: "Stripe ···1234", since: "Mar 2025" },
  { patient: "Amina K.", plan: "Trial", status: "trial", nextRenewal: "May 26, 2025", method: "—", since: "May 2025" },
  { patient: "Brian T.", plan: "$19.99 / mo", status: "past_due", nextRenewal: "May 10, 2025", method: "Stripe ···8800", since: "Oct 2024" },
  { patient: "Carlos R.", plan: "$19.99 / mo", status: "active", nextRenewal: "Jun 12, 2025", method: "Stripe ···5567", since: "Dec 2024" },
];

const PAYOUTS = [
  { doctor: "Dr. Okafor", balance: "$1,840", pending: "$340", month: "$620", status: "pending", commission: "42%" },
  { doctor: "Dr. Afolabi", balance: "$980", pending: "$180", month: "$310", status: "pending", commission: "42%" },
  { doctor: "Dr. Briggs", balance: "$4,100", pending: "$800", month: "$1,200", status: "approved", commission: "42%" },
  { doctor: "Dr. Ellis", balance: "$0", pending: "$0", month: "$0", status: "held", commission: "42%" },
  { doctor: "Dr. Nwachukwu", balance: "$0", pending: "$0", month: "$0", status: "pending", commission: "42%" },
];

const AUDIT_LOGS = [
  { actor: "admin@whatsappmd.com", role: "admin", action: "kyc_approved", target: "Dr. Yemi Afolabi", ip: "192.168.1.1", time: "Today 9:12 AM" },
  { actor: "192.168.1.4", role: "unknown", action: "failed_login", target: "admin@whatsappmd.com", ip: "192.168.1.4", time: "Today 8:50 AM" },
  { actor: "admin@whatsappmd.com", role: "admin", action: "license_suspended", target: "Dr. Cora Ellis — OH", ip: "192.168.1.1", time: "May 18 3:44 PM" },
  { actor: "system", role: "system", action: "prescription_retry_blocked", target: "Rx002 — DoseSpot timeout", ip: "—", time: "May 18 2:30 PM" },
  { actor: "admin@whatsappmd.com", role: "admin", action: "payout_approved", target: "Dr. James Briggs — $800", ip: "192.168.1.1", time: "May 17 11:00 AM" },
  { actor: "dr.okafor@whatsappmd.com", role: "doctor", action: "patient_record_accessed", target: "Patient P004 — Amina K.", ip: "10.0.0.5", time: "May 17 9:30 AM" },
  { actor: "admin@whatsappmd.com", role: "admin", action: "role_changed", target: "support1@whatsappmd.com → compliance", ip: "192.168.1.1", time: "May 16 4:00 PM" },
  { actor: "system", role: "system", action: "license_auto_blocked", target: "Dr. Cora Ellis — OH expired", ip: "—", time: "May 16 12:00 AM" },
];

// ─── STATUS CONFIGS ───────────────────────────────────────────────────────────
const S = {
  approved:           { label: "Approved",         color: C.emerald, bg: C.emeraldGlow },
  pending:            { label: "Pending",           color: C.amber,   bg: C.amberGlow },
  under_review:       { label: "Under Review",      color: C.primary, bg: C.primaryGlow },
  correction_required:{ label: "Correction Req.",   color: C.red,     bg: C.redGlow },
  suspended:          { label: "Suspended",         color: C.red,     bg: C.redGlow },
  rejected:           { label: "Rejected",          color: C.red,     bg: C.redGlow },
  active:             { label: "Active",            color: C.emerald, bg: C.emeraldGlow },
  expiring_soon:      { label: "Expiring Soon",     color: C.amber,   bg: C.amberGlow },
  expired:            { label: "Expired",           color: C.red,     bg: C.redGlow },
  pending_review:     { label: "Pending Review",    color: C.amber,   bg: C.amberGlow },
  available:          { label: "Available",         color: C.emerald, bg: C.emeraldGlow },
  busy:               { label: "Busy",              color: C.amber,   bg: C.amberGlow },
  off_duty:           { label: "Off Duty",          color: C.textMid, bg: C.border },
  awaiting_doctor:    { label: "Awaiting Doctor",   color: C.amber,   bg: C.amberGlow },
  triage_completed:   { label: "Triage Complete",   color: C.primary, bg: C.primaryGlow },
  triage_started:     { label: "Triage Started",    color: C.cyan,    bg: C.cyanGlow },
  in_progress:        { label: "In Progress",       color: C.emerald, bg: C.emeraldGlow },
  prescription_pending:{ label: "Rx Pending",       color: C.purple,  bg: C.purpleGlow },
  completed:          { label: "Completed",         color: C.textMid, bg: "#1E293B" },
  escalated:          { label: "Escalated",         color: C.red,     bg: C.redGlow },
  sent:               { label: "Sent",              color: C.emerald, bg: C.emeraldGlow },
  submitted:          { label: "Submitted",         color: C.primary, bg: C.primaryGlow },
  draft:              { label: "Draft",             color: C.textMid, bg: "#1E293B" },
  needs_manual_review:{ label: "Manual Review",     color: C.red,     bg: C.redGlow },
  failed:             { label: "Failed",            color: C.red,     bg: C.redGlow },
  past_due:           { label: "Past Due",          color: C.red,     bg: C.redGlow },
  trial:              { label: "Trial",             color: C.cyan,    bg: C.cyanGlow },
  cancelled:          { label: "Cancelled",         color: C.textMid, bg: "#1E293B" },
  held:               { label: "Held",              color: C.red,     bg: C.redGlow },
  paid_out:           { label: "Paid Out",          color: C.emerald, bg: C.emeraldGlow },
};

const SEV = {
  Low:      { color: C.emerald, bg: C.emeraldGlow },
  Moderate: { color: C.amber,   bg: C.amberGlow },
  High:     { color: "#F97316", bg: "rgba(249,115,22,0.15)" },
  Critical: { color: C.red,     bg: C.redGlow },
};

// ─── VIEWS ────────────────────────────────────────────────────────────────────

function OverviewView() {
  const [events] = useState(EVENTS);
  return (
    <div style={{ padding: "28px 32px" }}>
      <SectionHeader title="Command Center" sub="Real-time platform overview · WhatsAppMD Admin" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
        <KpiCard label="Total Patients" value="1,284" icon="👥" accent={C.primary} delta="↑ 48 this week" />
        <KpiCard label="Total Doctors" value="24" icon="🩺" accent={C.cyan} />
        <KpiCard label="Active Consultations" value="11" icon="💬" accent={C.emerald} delta="3 critical" />
        <KpiCard label="Total Revenue (MTD)" value="$24,180" icon="💵" accent={C.purple} delta="↑ 12% vs last month" />
        <KpiCard label="Pending KYC" value="7" icon="🔍" accent={C.amber} />
        <KpiCard label="Active Doctors" value="18" icon="✅" accent={C.emerald} />
        <KpiCard label="Prescriptions Issued" value="342" icon="💊" accent={C.primary} />
        <KpiCard label="Payouts Pending" value="6" icon="⏳" accent={C.amber} delta="$1,320 total" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 16 }}>
        {/* Provider health */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: C.text, marginBottom: 14 }}>Integration Health</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { name: "DoseSpot (Primary Rx)", status: "operational", latency: "210ms", last: "2m ago" },
              { name: "DrFirst (Backup Rx)", status: "operational", latency: "340ms", last: "5m ago" },
              { name: "Webex Service App", status: "operational", latency: "180ms", last: "1m ago" },
              { name: "WhatsApp Cloud API", status: "operational", latency: "95ms", last: "30s ago" },
              { name: "Stripe Payments", status: "operational", latency: "120ms", last: "1m ago" },
              { name: "Smile ID (KYC)", status: "degraded", latency: "1.2s", last: "4m ago" },
            ].map((svc) => (
              <div key={svc.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: C.surface, borderRadius: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: svc.status === "operational" ? C.emerald : C.amber, boxShadow: `0 0 6px ${svc.status === "operational" ? C.emerald : C.amber}` }} />
                  <span style={{ fontSize: 13, color: C.text }}>{svc.name}</span>
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: C.textSoft }}>{svc.latency}</span>
                  <span style={{ fontSize: 11, color: C.textMid }}>Last: {svc.last}</span>
                  <Pill text={svc.status} color={svc.status === "operational" ? C.emerald : C.amber} bg={svc.status === "operational" ? C.emeraldGlow : C.amberGlow} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Event stream */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: C.text, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: C.emerald, display: "inline-block", boxShadow: `0 0 6px ${C.emerald}` }} />
            Live Event Stream
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 1, maxHeight: 340, overflowY: "auto" }}>
            {events.map((e, i) => (
              <div key={i} style={{ padding: "9px 0", borderBottom: `1px solid ${C.border}`, display: "flex", gap: 10, alignItems: "flex-start" }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: e.color, marginTop: 5, flexShrink: 0, boxShadow: `0 0 4px ${e.color}` }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: C.textMid, lineHeight: 1.4 }}>{e.msg}</div>
                  <div style={{ fontSize: 10, color: C.textSoft, marginTop: 3 }}>{e.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DoctorsView() {
  const [search, setSearch] = useState("");
  const [filterKyc, setFilterKyc] = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered = DOCTORS.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchKyc = filterKyc === "all" || d.kyc === filterKyc;
    return matchSearch && matchKyc;
  });

  if (selected) {
    const d = selected;
    return (
      <div style={{ padding: "28px 32px" }}>
        <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: C.primary, fontSize: 13, fontWeight: 600, cursor: "pointer", marginBottom: 16 }}>← Back</button>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 24 }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 20 }}>
              <div style={{ width: 52, height: 52, borderRadius: "50%", background: C.primaryGlow, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: C.primary }}>{d.name.split(" ")[1][0]}{d.name.split(" ")[2]?.[0] || ""}</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 18, color: C.text }}>{d.name}</div>
                <div style={{ fontSize: 13, color: C.textMid }}>{d.specialty} · {d.state}</div>
              </div>
            </div>
            {[["NPI", d.npi], ["Consultations", d.consultations], ["Total Earnings", d.earnings], ["Commission", "42%"]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
                <span style={{ fontSize: 12, color: C.textSoft, fontWeight: 600 }}>{k}</span>
                <span style={{ fontSize: 13, color: C.text }}>{v}</span>
              </div>
            ))}
            <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
              <Btn color={C.emerald}>Approve Doctor</Btn>
              <Btn color={C.amber}>Assign Consultation</Btn>
              <Btn color={C.red}>Suspend</Btn>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: C.text, marginBottom: 12 }}>KYC Status</div>
              <Badge text={S[d.kyc]?.label || d.kyc} color={S[d.kyc]?.color || C.textMid} bg={S[d.kyc]?.bg || C.border} />
            </div>
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: C.text, marginBottom: 12 }}>License Status</div>
              <Badge text={S[d.license]?.label || d.license} color={S[d.license]?.color || C.textMid} bg={S[d.license]?.bg || C.border} />
            </div>
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: C.text, marginBottom: 12 }}>Availability</div>
              <Badge text={S[d.availability]?.label || d.availability} color={S[d.availability]?.color || C.textMid} bg={S[d.availability]?.bg || C.border} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "28px 32px" }}>
      <SectionHeader title="Doctor Management" sub={`${DOCTORS.length} providers on platform`} action={<Btn color={C.primary}>+ Invite Doctor</Btn>} />
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, specialty, state…" style={{ flex: 1, padding: "10px 14px", borderRadius: 8, border: `1px solid ${C.border}`, background: C.card, color: C.text, fontSize: 13, outline: "none" }} />
        {["all", "approved", "pending", "correction_required"].map((f) => (
          <button key={f} onClick={() => setFilterKyc(f)} style={{ padding: "8px 14px", borderRadius: 8, border: `1px solid ${filterKyc === f ? C.primary : C.border}`, background: filterKyc === f ? C.primaryGlow : C.card, color: filterKyc === f ? C.primary : C.textMid, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
            {f === "all" ? "All KYC" : S[f]?.label}
          </button>
        ))}
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr 100px", padding: "10px 20px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
          {["Doctor", "Specialty", "KYC", "License", "Availability", "Consultations", "Actions"].map((h) => (
            <div key={h} style={{ fontSize: 10, fontWeight: 700, color: C.textSoft, textTransform: "uppercase", letterSpacing: "0.08em" }}>{h}</div>
          ))}
        </div>
        {filtered.map((d, i) => (
          <div key={d.id} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr 100px", padding: "14px 20px", borderBottom: i < filtered.length - 1 ? `1px solid ${C.border}` : "none", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, color: C.text }}>{d.name}</div>
              <div style={{ fontSize: 11, color: C.textSoft }}>{d.state} · NPI {d.npi}</div>
            </div>
            <div style={{ fontSize: 12, color: C.textMid }}>{d.specialty}</div>
            <Badge text={S[d.kyc]?.label || d.kyc} color={S[d.kyc]?.color} bg={S[d.kyc]?.bg} />
            <Badge text={S[d.license]?.label || d.license} color={S[d.license]?.color} bg={S[d.license]?.bg} />
            <Badge text={S[d.availability]?.label || d.availability} color={S[d.availability]?.color} bg={S[d.availability]?.bg} />
            <div style={{ fontSize: 13, color: C.text, fontWeight: 600 }}>{d.consultations}</div>
            <button onClick={() => setSelected(d)} style={{ background: C.primaryGlow, color: C.primary, border: `1px solid ${C.primary}44`, borderRadius: 7, padding: "6px 12px", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>View</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function KycView() {
  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState("");

  return (
    <div style={{ padding: "28px 32px" }}>
      <SectionHeader title="KYC & Verification" sub="Doctor onboarding review queue" />
      <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 1fr" : "1fr", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {KYC_QUEUE.map((k) => (
            <div key={k.id} onClick={() => setSelected(k)} style={{ background: selected?.id === k.id ? C.surface : C.card, border: `1px solid ${selected?.id === k.id ? C.primary : C.border}`, borderRadius: 12, padding: 18, cursor: "pointer", transition: "border 0.2s" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: C.text }}>{k.doctor}</div>
                <Badge text={S[k.status]?.label || k.status} color={S[k.status]?.color} bg={S[k.status]?.bg} />
              </div>
              <div style={{ fontSize: 11, color: C.textSoft, marginBottom: 8 }}>Submitted: {k.submitted}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {k.items.map((item, i) => (
                  <span key={i} style={{ fontSize: 11, background: item.includes("✗") ? C.redGlow : item.includes("⏳") ? C.amberGlow : C.emeraldGlow, color: item.includes("✗") ? C.red : item.includes("⏳") ? C.amber : C.emerald, padding: "3px 8px", borderRadius: 6, fontWeight: 600 }}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 24 }}>
            <div style={{ fontWeight: 700, fontSize: 16, color: C.text, marginBottom: 4 }}>{selected.doctor}</div>
            <div style={{ fontSize: 12, color: C.textSoft, marginBottom: 16 }}>Submitted: {selected.submitted}</div>
            <div style={{ fontWeight: 600, fontSize: 12, color: C.textMid, marginBottom: 8 }}>Document Checklist</div>
            {selected.items.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
                <span style={{ fontSize: 16 }}>{item.includes("✗") ? "❌" : item.includes("⏳") ? "🕐" : "✅"}</span>
                <span style={{ fontSize: 13, color: C.text }}>{item.replace(/[✓✗⏳]/g, "").trim()}</span>
              </div>
            ))}
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 12, color: C.textMid, fontWeight: 600, marginBottom: 6 }}>Internal Note</div>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add review note…" style={{ width: "100%", minHeight: 80, padding: 10, borderRadius: 8, border: `1px solid ${C.border}`, background: C.surface, color: C.text, fontSize: 12, resize: "none", outline: "none", boxSizing: "border-box" }} />
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
              <Btn color={C.emerald}>Approve</Btn>
              <Btn color={C.red}>Reject</Btn>
              <Btn color={C.amber}>Request Correction</Btn>
              <Btn color={C.primary}>Mark Under Review</Btn>
              <Btn color={C.red}>Suspend</Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function LicensesView() {
  return (
    <div style={{ padding: "28px 32px" }}>
      <SectionHeader title="License Registry" sub="State license status across all providers" />
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        {[["Expiring Soon", C.amber, LICENSES.filter(l => l.status === "expiring_soon").length],
          ["Expired", C.red, LICENSES.filter(l => l.status === "expired").length],
          ["Pending Review", C.primary, LICENSES.filter(l => l.status === "pending_review").length]].map(([label, color, count]) => (
          <div key={label} style={{ background: color + "18", border: `1px solid ${color}44`, borderRadius: 8, padding: "10px 16px", display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 18, fontWeight: 800, color }}>{count}</span>
            <span style={{ fontSize: 12, color, fontWeight: 600 }}>{label}</span>
          </div>
        ))}
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1.5fr 1fr 1fr 1fr 100px", padding: "10px 20px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
          {["Doctor", "State", "License #", "Issuing Board", "Expires", "Status", "Actions"].map((h) => (
            <div key={h} style={{ fontSize: 10, fontWeight: 700, color: C.textSoft, textTransform: "uppercase", letterSpacing: "0.08em" }}>{h}</div>
          ))}
        </div>
        {LICENSES.map((l, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1.5fr 1fr 1fr 1fr 100px", padding: "14px 20px", borderBottom: i < LICENSES.length - 1 ? `1px solid ${C.border}` : "none", alignItems: "center" }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: C.text }}>{l.doctor}</div>
            <div style={{ fontSize: 13, color: C.textMid }}>{l.state}</div>
            <div style={{ fontSize: 12, color: C.textSoft, fontFamily: "monospace" }}>{l.number}</div>
            <div style={{ fontSize: 12, color: C.textMid }}>{l.board}</div>
            <div style={{ fontSize: 12, color: l.status === "expired" ? C.red : C.textMid }}>{l.expires}</div>
            <Badge text={S[l.status]?.label || l.status} color={S[l.status]?.color} bg={S[l.status]?.bg} />
            <div style={{ display: "flex", gap: 4 }}>
              <Btn small color={C.emerald}>Approve</Btn>
              <Btn small color={C.red}>Block</Btn>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PatientsView() {
  const [search, setSearch] = useState("");
  const filtered = PATIENTS.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.state.toLowerCase().includes(search.toLowerCase()));
  return (
    <div style={{ padding: "28px 32px" }}>
      <SectionHeader title="Patient Management" sub={`${PATIENTS.length} patients shown`} />
      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, state…" style={{ width: "100%", marginBottom: 16, padding: "10px 14px", borderRadius: 8, border: `1px solid ${C.border}`, background: C.card, color: C.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr 1fr 100px", padding: "10px 20px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
          {["Patient", "Phone", "State", "Subscription", "Consults", "Consent", "Actions"].map(h => (
            <div key={h} style={{ fontSize: 10, fontWeight: 700, color: C.textSoft, textTransform: "uppercase", letterSpacing: "0.08em" }}>{h}</div>
          ))}
        </div>
        {filtered.map((p, i) => (
          <div key={p.id} style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr 1fr 100px", padding: "13px 20px", borderBottom: i < filtered.length - 1 ? `1px solid ${C.border}` : "none", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13, color: C.text }}>{p.name}</div>
              <div style={{ fontSize: 11, color: C.textSoft }}>DOB: {p.dob}</div>
            </div>
            <div style={{ fontSize: 12, color: C.textMid, fontFamily: "monospace" }}>{p.phone}</div>
            <div style={{ fontSize: 12, color: C.textMid }}>{p.state}</div>
            <Badge text={S[p.sub]?.label || p.sub} color={S[p.sub]?.color} bg={S[p.sub]?.bg} />
            <div style={{ fontSize: 13, color: C.text, fontWeight: 600 }}>{p.consults}</div>
            <Badge text={p.consent === "signed" ? "Signed" : "Pending"} color={p.consent === "signed" ? C.emerald : C.amber} bg={p.consent === "signed" ? C.emeraldGlow : C.amberGlow} />
            <div style={{ display: "flex", gap: 4 }}>
              <Btn small color={C.primary}>View</Btn>
              <Btn small color={C.red}>Suspend</Btn>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ConsultationsView() {
  const [filter, setFilter] = useState("all");
  const filters = ["all", "triage_completed", "awaiting_doctor", "in_progress", "prescription_pending", "completed", "escalated"];
  const filtered = filter === "all" ? CONSULTATIONS : CONSULTATIONS.filter(c => c.status === filter);
  return (
    <div style={{ padding: "28px 32px" }}>
      <SectionHeader title="Consultation Monitoring" sub="Platform-wide consultation visibility" />
      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: "6px 13px", borderRadius: 20, border: `1px solid ${filter === f ? C.primary : C.border}`, background: filter === f ? C.primaryGlow : C.card, color: filter === f ? C.primary : C.textMid, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
            {f === "all" ? "All" : S[f]?.label || f}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map((c) => (
          <div key={c.id} style={{ background: C.card, border: `1px solid ${c.severity === "Critical" ? C.red + "66" : C.border}`, borderRadius: 12, padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.primaryGlow, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, color: C.primary }}>{c.patient[0]}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: C.text }}>{c.patient}</div>
                <div style={{ fontSize: 12, color: C.textMid, marginTop: 2 }}>Assigned: {c.doctor} · {c.region} · Started {c.started}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <Badge text={c.severity} color={SEV[c.severity]?.color} bg={SEV[c.severity]?.bg} />
              <Badge text={S[c.status]?.label || c.status} color={S[c.status]?.color} bg={S[c.status]?.bg} />
              <Btn small color={C.primary}>View</Btn>
              <Btn small color={C.amber}>Reassign</Btn>
              {c.severity === "Critical" && <Btn small color={C.red}>Escalate</Btn>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WebexView() {
  return (
    <div style={{ padding: "28px 32px" }}>
      <SectionHeader title="Webex Session Logs" sub="Video consultation audit and management" />
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <div style={{ background: C.emeraldGlow, border: `1px solid ${C.emerald}44`, borderRadius: 8, padding: "10px 16px" }}>
          <span style={{ fontSize: 18, fontWeight: 800, color: C.emerald }}>1</span>
          <span style={{ fontSize: 12, color: C.emerald, fontWeight: 600, marginLeft: 6 }}>Active Now</span>
        </div>
        <div style={{ background: C.primaryGlow, border: `1px solid ${C.primary}44`, borderRadius: 8, padding: "10px 16px" }}>
          <span style={{ fontSize: 18, fontWeight: 800, color: C.primary }}>2</span>
          <span style={{ fontSize: 12, color: C.primary, fontWeight: 600, marginLeft: 6 }}>Ended Sessions</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {WEBEX_SESSIONS.map((s) => (
          <div key={s.id} style={{ background: C.card, border: `1px solid ${s.status === "active" ? C.emerald + "55" : C.border}`, borderRadius: 12, padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: C.text }}>{s.doctor} ↔ {s.patient}</span>
                  <Badge text={s.status === "active" ? "● Live" : "Ended"} color={s.status === "active" ? C.emerald : C.textMid} bg={s.status === "active" ? C.emeraldGlow : "#1E293B"} dot={false} />
                </div>
                <div style={{ fontSize: 12, color: C.textSoft }}>Meeting ID: {s.meeting} · Consult #{s.consult} · Host Key: {s.hostKey}</div>
                <div style={{ fontSize: 12, color: C.textSoft, marginTop: 3 }}>Started: {s.started}{s.ended ? ` · Ended: ${s.ended}` : ""}</div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                {s.status === "active" && <><Btn small color={C.primary}>Join</Btn><Btn small color={C.amber}>Resend Link</Btn><Btn small color={C.red}>End Session</Btn></>}
                {s.status === "ended" && <Btn small color={C.primary}>View Audit</Btn>}
              </div>
            </div>
            <div style={{ marginTop: 14, display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["meeting_created", "link_sent_to_patient", s.status === "active" ? "doctor_joined" : "doctor_joined", s.status !== "active" ? "meeting_ended" : null].filter(Boolean).map((evt, i) => (
                <span key={i} style={{ fontSize: 10, background: C.surface, color: C.textMid, border: `1px solid ${C.border}`, borderRadius: 5, padding: "3px 8px", fontFamily: "monospace" }}>{evt}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PrescriptionsAdminView() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? PRESCRIPTIONS : PRESCRIPTIONS.filter(r => r.status === filter);
  return (
    <div style={{ padding: "28px 32px" }}>
      <SectionHeader title="Prescription Management" sub="Provider-agnostic prescription monitoring" />
      {/* Provider health */}
      <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
        {[["DoseSpot (Primary)", "operational", C.emerald], ["DrFirst (Backup)", "operational", C.emerald], ["Oystehr", "degraded", C.amber]].map(([name, status, color]) => (
          <div key={name} style={{ background: color + "18", border: `1px solid ${color}44`, borderRadius: 8, padding: "10px 14px", display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: color, boxShadow: `0 0 5px ${color}` }} />
            <span style={{ fontSize: 12, color, fontWeight: 600 }}>{name}</span>
            <span style={{ fontSize: 11, color: C.textSoft }}>{status}</span>
          </div>
        ))}
        <div style={{ marginLeft: "auto", background: C.redGlow, border: `1px solid ${C.red}44`, borderRadius: 8, padding: "10px 14px", display: "flex", gap: 6, alignItems: "center" }}>
          <span style={{ fontSize: 14 }}>⚠️</span>
          <span style={{ fontSize: 12, color: C.red, fontWeight: 600 }}>1 needs manual review · 1 failed</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
        {["all", "sent", "submitted", "needs_manual_review", "failed", "draft"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: "6px 12px", borderRadius: 20, border: `1px solid ${filter === f ? C.primary : C.border}`, background: filter === f ? C.primaryGlow : C.card, color: filter === f ? C.primary : C.textMid, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
            {f === "all" ? "All" : S[f]?.label || f}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map((rx) => (
          <div key={rx.id} style={{ background: C.card, border: `1px solid ${rx.status === "needs_manual_review" || rx.status === "failed" ? C.red + "55" : C.border}`, borderRadius: 12, padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, color: C.text }}>{rx.medication}</div>
              <div style={{ fontSize: 12, color: C.textMid, marginTop: 2 }}>{rx.patient} · {rx.doctor} · {rx.pharmacy}</div>
              <div style={{ fontSize: 11, color: C.textSoft, marginTop: 2 }}>Provider: {rx.provider} · {rx.date}</div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <Badge text={S[rx.status]?.label || rx.status} color={S[rx.status]?.color} bg={S[rx.status]?.bg} />
              {(rx.status === "needs_manual_review" || rx.status === "failed") && <Btn small color={C.amber}>Manual Retry</Btn>}
              <Btn small color={C.primary}>View</Btn>
              <Btn small color={C.red}>Cancel</Btn>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PaymentsView() {
  return (
    <div style={{ padding: "28px 32px" }}>
      <SectionHeader title="Payments & Subscriptions" sub="Patient subscription and revenue management" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        <KpiCard label="Active Subs" value="1,104" icon="✅" accent={C.emerald} />
        <KpiCard label="Trial" value="89" icon="🕐" accent={C.cyan} />
        <KpiCard label="Past Due" value="42" icon="⚠️" accent={C.amber} />
        <KpiCard label="MRR" value="$22,069" icon="💵" accent={C.purple} />
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 1.5fr 1.5fr 80px", padding: "10px 20px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
          {["Patient", "Plan", "Status", "Next Renewal", "Payment Method", "Actions"].map(h => (
            <div key={h} style={{ fontSize: 10, fontWeight: 700, color: C.textSoft, textTransform: "uppercase", letterSpacing: "0.08em" }}>{h}</div>
          ))}
        </div>
        {PAYMENTS.map((p, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 1.5fr 1.5fr 80px", padding: "13px 20px", borderBottom: i < PAYMENTS.length - 1 ? `1px solid ${C.border}` : "none", alignItems: "center" }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: C.text }}>{p.patient}</div>
            <div style={{ fontSize: 12, color: C.textMid }}>{p.plan}</div>
            <Badge text={S[p.status]?.label || p.status} color={S[p.status]?.color} bg={S[p.status]?.bg} />
            <div style={{ fontSize: 12, color: p.status === "past_due" ? C.red : C.textMid }}>{p.nextRenewal}</div>
            <div style={{ fontSize: 11, color: C.textSoft, fontFamily: "monospace" }}>{p.method}</div>
            <div style={{ display: "flex", gap: 4 }}>
              <Btn small color={C.primary}>View</Btn>
              {p.status === "past_due" && <Btn small color={C.amber}>Retry</Btn>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PayoutsView() {
  return (
    <div style={{ padding: "28px 32px" }}>
      <SectionHeader title="Doctor Payouts" sub="Wallet balances and payout approvals" action={<Btn color={C.primary}>Export Report</Btn>} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 20 }}>
        <KpiCard label="Total Pending" value="$1,320" icon="⏳" accent={C.amber} />
        <KpiCard label="Paid This Month" value="$8,240" icon="✅" accent={C.emerald} />
        <KpiCard label="Held / Disputed" value="$0" icon="🔒" accent={C.red} />
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 140px", padding: "10px 20px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
          {["Doctor", "Balance", "Pending", "This Month", "Status", "Actions"].map(h => (
            <div key={h} style={{ fontSize: 10, fontWeight: 700, color: C.textSoft, textTransform: "uppercase", letterSpacing: "0.08em" }}>{h}</div>
          ))}
        </div>
        {PAYOUTS.map((p, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 140px", padding: "14px 20px", borderBottom: i < PAYOUTS.length - 1 ? `1px solid ${C.border}` : "none", alignItems: "center" }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: C.text }}>{p.doctor}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{p.balance}</div>
            <div style={{ fontSize: 13, color: C.amber, fontWeight: 600 }}>{p.pending}</div>
            <div style={{ fontSize: 13, color: C.emerald, fontWeight: 600 }}>{p.month}</div>
            <Badge text={S[p.status]?.label || p.status} color={S[p.status]?.color} bg={S[p.status]?.bg} />
            <div style={{ display: "flex", gap: 5 }}>
              {p.status === "pending" && p.pending !== "$0" && <Btn small color={C.emerald}>Approve</Btn>}
              {p.status === "approved" && <Btn small color={C.primary}>Process</Btn>}
              {p.status === "held" && <Btn small color={C.amber}>Review</Btn>}
              <Btn small color={C.textMid}>History</Btn>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsView() {
  const [tab, setTab] = useState("platform");
  const tabs = [["platform", "Platform"], ["integrations", "Integrations"], ["roles", "Roles"], ["notifications", "Notifications"]];
  return (
    <div style={{ padding: "28px 32px" }}>
      <SectionHeader title="Platform Settings" />
      <div style={{ display: "flex", gap: 4, marginBottom: 20, borderBottom: `1px solid ${C.border}` }}>
        {tabs.map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{ padding: "10px 16px", background: "none", border: "none", borderBottom: tab === id ? `2px solid ${C.primary}` : "2px solid transparent", color: tab === id ? C.primary : C.textMid, fontWeight: 700, fontSize: 13, cursor: "pointer", marginBottom: -1 }}>{label}</button>
        ))}
      </div>
      {tab === "platform" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[["Platform Name", "WhatsAppMD"], ["Subscription Price", "$19.99 / month"], ["Doctor Commission", "42%"], ["AI Triage Provider", "Claude (Anthropic)"], ["Support Email", "support@whatsappmd.com"], ["Default State Coverage", "TX, CA, NY, FL, OH"]].map(([label, val]) => (
            <div key={label} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: 16 }}>
              <div style={{ fontSize: 11, color: C.textSoft, fontWeight: 700, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.text, marginBottom: 10 }}>{val}</div>
              <Btn small color={C.primary}>Edit</Btn>
            </div>
          ))}
        </div>
      )}
      {tab === "integrations" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { name: "Webex Service App", key: "WEBEX_CLIENT_ID / SECRET", status: "connected" },
            { name: "DoseSpot (Primary Rx)", key: "DOSESPOT_API_KEY", status: "connected" },
            { name: "DrFirst (Backup Rx)", key: "DRFIRST_API_KEY", status: "connected" },
            { name: "WhatsApp Cloud API", key: "WA_PHONE_NUMBER_ID / TOKEN", status: "connected" },
            { name: "Stripe", key: "STRIPE_SECRET_KEY / WEBHOOK", status: "connected" },
            { name: "Smile ID (KYC)", key: "SMILEID_PARTNER_ID / API_KEY", status: "degraded" },
            { name: "SendGrid (Email)", key: "SENDGRID_API_KEY", status: "connected" },
            { name: "Oystehr (Rx Fallback)", key: "OYSTEHR_API_KEY", status: "connected" },
          ].map((intg) => (
            <div key={intg.name} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: C.text }}>{intg.name}</div>
                <div style={{ fontSize: 11, color: C.textSoft, fontFamily: "monospace", marginTop: 3 }}>{intg.key}</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Badge text={intg.status === "connected" ? "Connected" : "Degraded"} color={intg.status === "connected" ? C.emerald : C.amber} bg={intg.status === "connected" ? C.emeraldGlow : C.amberGlow} />
                <Btn small color={C.primary}>Configure</Btn>
              </div>
            </div>
          ))}
        </div>
      )}
      {tab === "roles" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { email: "admin@whatsappmd.com", role: "super_admin", last: "Today 9:12 AM" },
            { email: "compliance@whatsappmd.com", role: "compliance", last: "Today 8:45 AM" },
            { email: "support1@whatsappmd.com", role: "support", last: "May 17" },
            { email: "ops@whatsappmd.com", role: "operations", last: "May 18" },
          ].map((u) => (
            <div key={u.email} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: C.text }}>{u.email}</div>
                <div style={{ fontSize: 11, color: C.textSoft, marginTop: 2 }}>Last active: {u.last}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Badge text={u.role} color={C.cyan} bg={C.cyanGlow} />
                <Btn small color={C.primary}>Change Role</Btn>
                <Btn small color={C.red}>Revoke</Btn>
              </div>
            </div>
          ))}
        </div>
      )}
      {tab === "notifications" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[["New patient onboarded", true], ["Doctor KYC submitted", true], ["License expiry alert", true], ["Prescription failure", true], ["Failed login attempt", true], ["Consultation escalated", true], ["Subscription past due", false]].map(([label, on]) => (
            <div key={label} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 13, color: C.text }}>{label}</span>
              <div style={{ width: 38, height: 20, borderRadius: 10, background: on ? C.emerald : C.border, display: "flex", alignItems: "center", padding: "2px", cursor: "pointer", transition: "background 0.2s" }}>
                <div style={{ width: 16, height: 16, borderRadius: "50%", background: C.white, transform: on ? "translateX(18px)" : "translateX(0)", transition: "transform 0.2s" }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AuditView() {
  const actionColors = {
    kyc_approved: C.emerald, failed_login: C.red, license_suspended: C.red,
    prescription_retry_blocked: C.amber, payout_approved: C.emerald,
    patient_record_accessed: C.primary, role_changed: C.purple, license_auto_blocked: C.red,
  };
  return (
    <div style={{ padding: "28px 32px" }}>
      <SectionHeader title="Audit Logs" sub="Full traceability for all sensitive platform actions" action={<Btn color={C.primary}>Export CSV</Btn>} />
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 2fr 2fr 1.2fr 1.2fr", padding: "10px 20px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
          {["Actor", "Role", "Action", "Target", "IP Address", "Timestamp"].map(h => (
            <div key={h} style={{ fontSize: 10, fontWeight: 700, color: C.textSoft, textTransform: "uppercase", letterSpacing: "0.08em" }}>{h}</div>
          ))}
        </div>
        {AUDIT_LOGS.map((log, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 2fr 2fr 1.2fr 1.2fr", padding: "13px 20px", borderBottom: i < AUDIT_LOGS.length - 1 ? `1px solid ${C.border}` : "none", alignItems: "center" }}>
            <div style={{ fontSize: 12, color: C.text, fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{log.actor}</div>
            <Badge text={log.role} color={log.role === "admin" ? C.primary : log.role === "system" ? C.cyan : log.role === "doctor" ? C.emerald : C.red} bg={log.role === "admin" ? C.primaryGlow : log.role === "system" ? C.cyanGlow : log.role === "doctor" ? C.emeraldGlow : C.redGlow} />
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: actionColors[log.action] || C.textSoft, flexShrink: 0 }} />
              <span style={{ fontSize: 11, color: actionColors[log.action] || C.textMid, fontFamily: "monospace" }}>{log.action}</span>
            </div>
            <div style={{ fontSize: 12, color: C.textMid, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{log.target}</div>
            <div style={{ fontSize: 11, color: C.textSoft, fontFamily: "monospace" }}>{log.ip}</div>
            <div style={{ fontSize: 11, color: C.textSoft }}>{log.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SHELL ────────────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [active, setActive] = useState("overview");

  const renderView = () => {
    switch (active) {
      case "overview":       return <OverviewView />;
      case "doctors":        return <DoctorsView />;
      case "kyc":            return <KycView />;
      case "licenses":       return <LicensesView />;
      case "patients":       return <PatientsView />;
      case "consultations":  return <ConsultationsView />;
      case "webex":          return <WebexView />;
      case "prescriptions":  return <PrescriptionsAdminView />;
      case "payments":       return <PaymentsView />;
      case "payouts":        return <PayoutsView />;
      case "settings":       return <SettingsView />;
      case "audit":          return <AuditView />;
      default: return null;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'DM Sans', 'Inter', sans-serif", background: C.bg, overflow: "hidden" }}>
      {/* Sidebar */}
      <div style={{ width: 228, background: C.surface, borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        {/* Logo */}
        <div style={{ padding: "18px 18px 14px", borderBottom: `1px solid ${C.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>⚕</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 13, color: C.text }}>WhatsAppMD</div>
              <div style={{ fontSize: 10, color: C.textSoft }}>Admin Command Center</div>
            </div>
          </div>
        </div>

        {/* Admin badge */}
        <div style={{ margin: "12px 12px 0", background: C.primaryGlow, border: `1px solid ${C.primary}33`, borderRadius: 10, padding: "10px 12px", display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: C.primary, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 12, color: C.white }}>A</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>admin@whatsappmd</div>
            <div style={{ fontSize: 10, color: C.primary, fontWeight: 600 }}>super_admin</div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "10px 8px", display: "flex", flexDirection: "column", gap: 1, overflowY: "auto" }}>
          {NAV.map((item) => {
            const isActive = active === item.id;
            return (
              <button key={item.id} onClick={() => setActive(item.id)} style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 10px", borderRadius: 7, border: "none", background: isActive ? C.primaryGlow : "none", color: isActive ? C.primary : C.textMid, fontSize: 12, fontWeight: isActive ? 700 : 500, cursor: "pointer", textAlign: "left", width: "100%", transition: "background 0.15s" }}>
                <span style={{ fontSize: 14, width: 18, textAlign: "center", flexShrink: 0 }}>{item.icon}</span>
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.badge && (
                  <span style={{ background: isActive ? C.primary : C.border, color: isActive ? C.white : C.textMid, fontSize: 10, fontWeight: 700, borderRadius: 10, padding: "1px 6px", minWidth: 18, textAlign: "center" }}>{item.badge}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div style={{ padding: "10px 8px", borderTop: `1px solid ${C.border}` }}>
          <button style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 10px", borderRadius: 7, border: "none", background: "none", color: C.textSoft, fontSize: 12, cursor: "pointer", width: "100%" }}>
            <span>🚪</span> Log out
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {renderView()}
      </div>
    </div>
  );
}
