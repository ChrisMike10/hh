
import { useState } from "react";

const COLORS = {
  bg: "#F0F4F8",
  surface: "#FFFFFF",
  border: "#E2E8F0",
  primary: "#1A6FB3",
  primaryLight: "#EBF4FF",
  emerald: "#059669",
  emeraldLight: "#ECFDF5",
  amber: "#D97706",
  amberLight: "#FFFBEB",
  red: "#DC2626",
  redLight: "#FEF2F2",
  slate: "#64748B",
  dark: "#0F172A",
  mid: "#334155",
  soft: "#94A3B8",
};

const NAV_ITEMS = [
  { id: "home", label: "Overview", icon: "⊞" },
  { id: "inbox", label: "Consultations", icon: "💬" },
  { id: "prescriptions", label: "Prescriptions", icon: "📋" },
  { id: "patients", label: "Patient History", icon: "👤" },
  { id: "wallet", label: "Wallet", icon: "💰" },
  { id: "settings", label: "Profile & Settings", icon: "⚙" },
];

const CONSULTATIONS = [
  { id: "C001", patient: "John D.", age: 32, gender: "M", complaint: "Headache and fever", severity: "Moderate", status: "awaiting_doctor", region: "Texas", started: "12 mins ago", sub: "Active" },
  { id: "C002", patient: "Sarah M.", age: 45, gender: "F", complaint: "Chest tightness, shortness of breath", severity: "High", status: "ai_triage_complete", region: "California", started: "4 mins ago", sub: "Active" },
  { id: "C003", patient: "Carlos R.", age: 28, gender: "M", complaint: "Rash on forearm, itching", severity: "Low", status: "in_progress", region: "Florida", started: "34 mins ago", sub: "Active" },
  { id: "C004", patient: "Amina K.", age: 61, gender: "F", complaint: "Dizziness, nausea after medication", severity: "Critical", status: "awaiting_doctor", region: "New York", started: "2 mins ago", sub: "Trial" },
  { id: "C005", patient: "Brian T.", age: 38, gender: "M", complaint: "Persistent cough, 5 days", severity: "Moderate", status: "prescription_pending", region: "Texas", started: "1 hr ago", sub: "Active" },
  { id: "C006", patient: "Lena P.", age: 52, gender: "F", complaint: "Lower back pain", severity: "Low", status: "completed", region: "Ohio", started: "3 hrs ago", sub: "Active" },
];

const MESSAGES = [
  { from: "patient", text: "Hi doctor, I've had a headache since yesterday morning. Also running a fever of 101.2°F.", time: "9:12 AM" },
  { from: "doctor", text: "Hi John, I've reviewed your triage. How would you describe the pain — throbbing, pressure, or sharp?", time: "9:14 AM" },
  { from: "patient", text: "It's more like a throbbing behind my eyes. The light is really bothering me too.", time: "9:16 AM" },
  { from: "doctor", text: "Understood. Any nausea, stiff neck, or sensitivity to sound?", time: "9:17 AM" },
  { from: "patient", text: "A little nausea, yes. No neck stiffness I think.", time: "9:18 AM" },
];

const PRESCRIPTIONS = [
  { id: "Rx001", patient: "Carlos R.", medication: "Hydrocortisone 1% Cream", dosage: "Apply thin layer", frequency: "Twice daily", duration: "7 days", status: "sent", pharmacy: "CVS Pharmacy, Miami FL", date: "Today, 10:02 AM" },
  { id: "Rx002", patient: "Brian T.", medication: "Amoxicillin 500mg", dosage: "1 capsule", frequency: "Three times daily", duration: "10 days", status: "draft", pharmacy: "Walgreens, Austin TX", date: "Today, 11:30 AM" },
  { id: "Rx003", patient: "Linda B.", medication: "Metformin 500mg", dosage: "1 tablet", frequency: "Twice daily with meals", duration: "30 days", status: "submitted", pharmacy: "Rite Aid, Dallas TX", date: "Yesterday" },
  { id: "Rx004", patient: "Tom S.", medication: "Lisinopril 10mg", dosage: "1 tablet", frequency: "Once daily", duration: "30 days", status: "needs_manual_review", pharmacy: "Walgreens, Houston TX", date: "Yesterday" },
];

const statusConfig = {
  awaiting_doctor: { label: "Awaiting Doctor", color: COLORS.amber, bg: COLORS.amberLight },
  ai_triage_complete: { label: "AI Triage Done", color: COLORS.primary, bg: COLORS.primaryLight },
  in_progress: { label: "In Progress", color: COLORS.emerald, bg: COLORS.emeraldLight },
  prescription_pending: { label: "Rx Pending", color: "#7C3AED", bg: "#F5F3FF" },
  completed: { label: "Completed", color: COLORS.slate, bg: "#F1F5F9" },
  sent: { label: "Sent", color: COLORS.emerald, bg: COLORS.emeraldLight },
  draft: { label: "Draft", color: COLORS.slate, bg: "#F1F5F9" },
  submitted: { label: "Submitted", color: COLORS.primary, bg: COLORS.primaryLight },
  needs_manual_review: { label: "Manual Review", color: COLORS.red, bg: COLORS.redLight },
};

const severityConfig = {
  Low: { color: COLORS.emerald, bg: COLORS.emeraldLight },
  Moderate: { color: COLORS.amber, bg: COLORS.amberLight },
  High: { color: "#EA580C", bg: "#FFF7ED" },
  Critical: { color: COLORS.red, bg: COLORS.redLight },
};

function Badge({ text, color, bg }) {
  return (
    <span style={{ background: bg, color, fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, letterSpacing: "0.02em" }}>
      {text}
    </span>
  );
}

function StatCard({ label, value, icon, accent }) {
  return (
    <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "16px 20px", display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 42, height: 42, borderRadius: 10, background: accent + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{icon}</div>
      <div>
        <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.dark, lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: 12, color: COLORS.soft, marginTop: 3, fontWeight: 500 }}>{label}</div>
      </div>
    </div>
  );
}

function HomeView() {
  return (
    <div style={{ padding: "28px 32px" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: COLORS.dark, margin: 0 }}>Good morning, Dr. Okafor 👋</h1>
        <p style={{ fontSize: 14, color: COLORS.soft, margin: "4px 0 0" }}>Tuesday, May 19 · You have 3 patients waiting</p>
      </div>

      {/* availability + license status */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <div style={{ background: COLORS.emeraldLight, border: `1px solid #A7F3D0`, borderRadius: 10, padding: "10px 16px", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.emerald }} />
          <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.emerald }}>Available</span>
          <span style={{ fontSize: 12, color: COLORS.slate, marginLeft: 4 }}>Toggle off</span>
        </div>
        <div style={{ background: COLORS.amberLight, border: `1px solid #FDE68A`, borderRadius: 10, padding: "10px 16px", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 14 }}>⚠️</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.amber }}>1 license expiring soon</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 28 }}>
        <StatCard label="Active Consultations" value="6" icon="🩺" accent={COLORS.primary} />
        <StatCard label="Waiting Patients" value="3" icon="⏳" accent={COLORS.amber} />
        <StatCard label="Completed Today" value="12" icon="✅" accent={COLORS.emerald} />
        <StatCard label="Pending Prescriptions" value="2" icon="💊" accent="#7C3AED" />
        <StatCard label="Today's Earnings" value="$124" icon="💵" accent={COLORS.emerald} />
        <StatCard label="Wallet Balance" value="$1,840" icon="🏦" accent={COLORS.primary} />
      </div>

      {/* License status */}
      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark, marginBottom: 14 }}>License Status by State</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { state: "Texas", number: "TX-2291-A", expires: "Dec 2026", status: "active" },
            { state: "California", number: "CA-88732", expires: "Jun 2025", status: "expiring_soon" },
            { state: "New York", number: "NY-4412-B", expires: "Mar 2027", status: "active" },
          ].map((lic) => (
            <div key={lic.state} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", background: COLORS.bg, borderRadius: 8 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: COLORS.dark, width: 90 }}>{lic.state}</div>
                <div style={{ fontSize: 12, color: COLORS.slate }}>{lic.number}</div>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 12, color: COLORS.slate }}>Expires {lic.expires}</span>
                <Badge
                  text={lic.status === "active" ? "Active" : "Expiring Soon"}
                  color={lic.status === "active" ? COLORS.emerald : COLORS.amber}
                  bg={lic.status === "active" ? COLORS.emeraldLight : COLORS.amberLight}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InboxView({ onOpenConsultation }) {
  const [filter, setFilter] = useState("all");
  const filters = ["all", "awaiting_doctor", "ai_triage_complete", "in_progress", "prescription_pending", "completed"];
  const filterLabels = { all: "All", awaiting_doctor: "Awaiting", ai_triage_complete: "Triage Done", in_progress: "In Progress", prescription_pending: "Rx Pending", completed: "Completed" };

  const filtered = filter === "all" ? CONSULTATIONS : CONSULTATIONS.filter((c) => c.status === filter);

  return (
    <div style={{ padding: "28px 32px" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: COLORS.dark, margin: "0 0 20px" }}>Consultation Inbox</h1>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: "6px 14px", borderRadius: 20, border: `1px solid ${filter === f ? COLORS.primary : COLORS.border}`, background: filter === f ? COLORS.primaryLight : COLORS.surface, color: filter === f ? COLORS.primary : COLORS.slate, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
            {filterLabels[f]}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.map((c) => {
          const sev = severityConfig[c.severity];
          const st = statusConfig[c.status];
          return (
            <div key={c.id} onClick={() => onOpenConsultation(c)} style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "16px 20px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "box-shadow 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)")}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: COLORS.primaryLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, color: COLORS.primary }}>
                  {c.patient.split(" ")[0][0]}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark }}>{c.patient} · <span style={{ fontWeight: 400, color: COLORS.slate }}>Age {c.age}, {c.gender}</span></div>
                  <div style={{ fontSize: 13, color: COLORS.mid, marginTop: 2 }}>{c.complaint}</div>
                  <div style={{ fontSize: 11, color: COLORS.soft, marginTop: 3 }}>{c.region} · Started {c.started}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
                <Badge text={c.severity} color={sev.color} bg={sev.bg} />
                <Badge text={st.label} color={st.color} bg={st.bg} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ConsultationDetail({ consultation, onBack }) {
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState(MESSAGES);
  const [activeTab, setActiveTab] = useState("chat");
  const [notes, setNotes] = useState("");
  const [showWebex, setShowWebex] = useState(false);
  const [webexCreated, setWebexCreated] = useState(false);

  const tabs = ["chat", "triage", "notes", "actions"];
  const tabLabels = { chat: "💬 Chat", triage: "🤖 AI Triage", notes: "📝 Notes", actions: "⚡ Actions" };

  const sendMessage = () => {
    if (!msg.trim()) return;
    setMessages([...messages, { from: "doctor", text: msg, time: "Now" }]);
    setMsg("");
  };

  return (
    <div style={{ padding: "28px 32px" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: COLORS.primary, fontSize: 13, fontWeight: 600, cursor: "pointer", marginBottom: 16, display: "flex", alignItems: "center", gap: 6 }}>← Back to Inbox</button>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: COLORS.dark, margin: 0 }}>{consultation.patient}</h1>
          <p style={{ color: COLORS.slate, fontSize: 13, margin: "4px 0 0" }}>Age {consultation.age} · {consultation.gender} · {consultation.region} · {consultation.sub} subscriber</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Badge text={consultation.severity} color={severityConfig[consultation.severity].color} bg={severityConfig[consultation.severity].bg} />
          <Badge text={statusConfig[consultation.status].label} color={statusConfig[consultation.status].color} bg={statusConfig[consultation.status].bg} />
        </div>
      </div>

      {/* Patient quick summary */}
      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 16, marginBottom: 16, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {[["Allergies", "Penicillin"], ["Conditions", "Hypertension"], ["Medications", "Lisinopril 10mg"], ["Last Consult", "Apr 2, 2025"]].map(([k, v]) => (
          <div key={k}>
            <div style={{ fontSize: 10, color: COLORS.soft, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>{k}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.dark, marginTop: 2 }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 16, borderBottom: `1px solid ${COLORS.border}` }}>
        {tabs.map((t) => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ padding: "10px 16px", background: "none", border: "none", borderBottom: activeTab === t ? `2px solid ${COLORS.primary}` : "2px solid transparent", color: activeTab === t ? COLORS.primary : COLORS.slate, fontWeight: 600, fontSize: 13, cursor: "pointer", marginBottom: -1 }}>
            {tabLabels[t]}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "chat" && (
        <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: 16, background: "#F8FAFC", borderBottom: `1px solid ${COLORS.border}`, fontSize: 12, color: COLORS.slate, display: "flex", alignItems: "center", gap: 6 }}>
            <span>📱</span> Messages relay to patient's WhatsApp · Patient number is protected
          </div>
          <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10, minHeight: 260, maxHeight: 320, overflowY: "auto" }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.from === "doctor" ? "flex-end" : "flex-start" }}>
                <div style={{ maxWidth: "70%", background: m.from === "doctor" ? COLORS.primary : "#F1F5F9", color: m.from === "doctor" ? "#fff" : COLORS.dark, borderRadius: 12, padding: "10px 14px", fontSize: 13 }}>
                  <div>{m.text}</div>
                  <div style={{ fontSize: 10, marginTop: 4, opacity: 0.7, textAlign: "right" }}>{m.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: 12, borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 10 }}>
            <input value={msg} onChange={(e) => setMsg(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()} placeholder="Type a message…" style={{ flex: 1, padding: "10px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 13, outline: "none", color: COLORS.dark }} />
            <button onClick={sendMessage} style={{ background: COLORS.primary, color: "#fff", border: "none", borderRadius: 8, padding: "10px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Send</button>
          </div>
        </div>
      )}

      {activeTab === "triage" && (
        <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark, marginBottom: 14 }}>🤖 AI Triage Summary</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              ["Symptoms Reported", "Throbbing headache, fever 101.2°F, photophobia, mild nausea"],
              ["Duration", "Since yesterday morning (~24 hours)"],
              ["Severity Score", "6/10 — Moderate"],
              ["Possible Category", "Migraine / Viral Febrile Illness"],
              ["Recommended Specialty", "General Practice / Neurology if worsens"],
              ["Red Flags", "None currently — monitor for neck stiffness, rash, confusion"],
            ].map(([k, v]) => (
              <div key={k} style={{ background: COLORS.bg, borderRadius: 8, padding: "12px 14px" }}>
                <div style={{ fontSize: 10, color: COLORS.soft, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>{k}</div>
                <div style={{ fontSize: 13, color: COLORS.dark }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "notes" && (
        <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark, marginBottom: 12 }}>Internal Doctor Notes (Private)</div>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Diagnosis notes, follow-up plan, recommended next steps…" style={{ width: "100%", minHeight: 180, padding: 14, borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 13, resize: "vertical", outline: "none", color: COLORS.dark, boxSizing: "border-box" }} />
          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <button style={{ background: COLORS.primary, color: "#fff", border: "none", borderRadius: 8, padding: "9px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Save Notes</button>
            <button style={{ background: COLORS.bg, color: COLORS.slate, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "9px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Flag for Admin</button>
          </div>
        </div>
      )}

      {activeTab === "actions" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Webex */}
          <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark, marginBottom: 12 }}>📹 Webex Video Consultation</div>
            {!webexCreated ? (
              <button onClick={() => setWebexCreated(true)} style={{ background: "#005073", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Create Webex Session</button>
            ) : (
              <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8, padding: 16 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: COLORS.primary, marginBottom: 8 }}>✅ Session Created — Link sent to patient's WhatsApp</div>
                <div style={{ fontSize: 12, color: COLORS.slate, marginBottom: 10 }}>Meeting ID: WX-88234-K · Host Key: 4421</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={{ background: COLORS.primary, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Join Session</button>
                  <button style={{ background: COLORS.surface, color: COLORS.slate, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "8px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Resend Link</button>
                  <button style={{ background: COLORS.redLight, color: COLORS.red, border: `1px solid #FECACA`, borderRadius: 8, padding: "8px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>End Session</button>
                </div>
              </div>
            )}
          </div>

          {/* Consultation actions */}
          <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark, marginBottom: 12 }}>⚡ Consultation Actions</div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {[
                ["Create Prescription", COLORS.primary, COLORS.primaryLight],
                ["Request More Info", COLORS.amber, COLORS.amberLight],
                ["Mark Complete", COLORS.emerald, COLORS.emeraldLight],
                ["Escalate to Admin", COLORS.red, COLORS.redLight],
                ["Refer to Specialist", "#7C3AED", "#F5F3FF"],
              ].map(([label, color, bg]) => (
                <button key={label} style={{ background: bg, color, border: `1px solid ${color}33`, borderRadius: 8, padding: "9px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{label}</button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PrescriptionsView() {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ medication: "", dosage: "", frequency: "", duration: "", instructions: "", pharmacy: "" });

  return (
    <div style={{ padding: "28px 32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: COLORS.dark, margin: 0 }}>Prescriptions</h1>
        <button onClick={() => setShowModal(true)} style={{ background: COLORS.primary, color: "#fff", border: "none", borderRadius: 8, padding: "10px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>+ New Prescription</button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {PRESCRIPTIONS.map((rx) => {
          const st = statusConfig[rx.status];
          return (
            <div key={rx.id} style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark }}>{rx.medication}</div>
                <div style={{ fontSize: 13, color: COLORS.slate, marginTop: 2 }}>{rx.patient} · {rx.dosage} · {rx.frequency} · {rx.duration}</div>
                <div style={{ fontSize: 12, color: COLORS.soft, marginTop: 3 }}>🏥 {rx.pharmacy} · {rx.date}</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Badge text={st.label} color={st.color} bg={st.bg} />
                <button style={{ background: COLORS.bg, color: COLORS.slate, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "6px 12px", fontSize: 12, cursor: "pointer" }}>View</button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: COLORS.surface, borderRadius: 16, padding: 28, width: 480, maxWidth: "90vw", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.dark, marginBottom: 20 }}>New Prescription</div>
            {[["medication", "Medication Name"], ["dosage", "Dosage"], ["frequency", "Frequency"], ["duration", "Duration"], ["pharmacy", "Pharmacy (search by ZIP/city)"], ["instructions", "Instructions"]].map(([field, label]) => (
              <div key={field} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.slate, display: "block", marginBottom: 4 }}>{label}</label>
                <input value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} placeholder={label} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 13, outline: "none", boxSizing: "border-box", color: COLORS.dark }} />
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <button onClick={() => setShowModal(false)} style={{ flex: 1, background: COLORS.primary, color: "#fff", border: "none", borderRadius: 8, padding: "11px 0", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Submit Prescription</button>
              <button onClick={() => setShowModal(false)} style={{ background: COLORS.bg, color: COLORS.slate, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "11px 18px", fontSize: 13, cursor: "pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WalletView() {
  return (
    <div style={{ padding: "28px 32px" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: COLORS.dark, margin: "0 0 20px" }}>Wallet & Earnings</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={{ background: `linear-gradient(135deg, ${COLORS.primary}, #1E40AF)`, borderRadius: 14, padding: "24px 24px", color: "#fff" }}>
          <div style={{ fontSize: 12, opacity: 0.8, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>Wallet Balance</div>
          <div style={{ fontSize: 36, fontWeight: 800, marginTop: 6 }}>$1,840.00</div>
          <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
            <button style={{ background: "rgba(255,255,255,0.2)", color: "#fff", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, padding: "8px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Request Payout</button>
            <button style={{ background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, padding: "8px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>View History</button>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <StatCard label="This Month" value="$620" icon="📅" accent={COLORS.emerald} />
          <StatCard label="Pending Payout" value="$340" icon="⏳" accent={COLORS.amber} />
        </div>
      </div>

      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark, marginBottom: 14 }}>Recent Earnings</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {[
            { patient: "John D.", date: "Today, 9:30 AM", amount: "+$8.40", sub: "$19.99 plan · 42% commission", status: "available" },
            { patient: "Sarah M.", date: "Today, 8:15 AM", amount: "+$8.40", sub: "$19.99 plan · 42% commission", status: "available" },
            { patient: "Carlos R.", date: "Yesterday", amount: "+$8.40", sub: "$19.99 plan · 42% commission", status: "paid_out" },
            { patient: "Amina K.", date: "Yesterday", amount: "+$8.40", sub: "$19.99 plan · 42% commission", status: "available" },
            { patient: "Brian T.", date: "May 17", amount: "+$8.40", sub: "$19.99 plan · 42% commission", status: "paid_out" },
          ].map((e, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < 4 ? `1px solid ${COLORS.border}` : "none" }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: COLORS.dark }}>{e.patient}</div>
                <div style={{ fontSize: 11, color: COLORS.soft, marginTop: 2 }}>{e.sub} · {e.date}</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontWeight: 700, fontSize: 14, color: COLORS.emerald }}>{e.amount}</span>
                <Badge text={e.status === "available" ? "Available" : "Paid Out"} color={e.status === "available" ? COLORS.emerald : COLORS.slate} bg={e.status === "available" ? COLORS.emeraldLight : "#F1F5F9"} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsView() {
  return (
    <div style={{ padding: "28px 32px" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: COLORS.dark, margin: "0 0 20px" }}>Profile & Settings</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Profile */}
        <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark, marginBottom: 16 }}>Doctor Profile</div>
          <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 20 }}>
            <div style={{ width: 60, height: 60, borderRadius: "50%", background: COLORS.primaryLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, color: COLORS.primary }}>DO</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, color: COLORS.dark }}>Dr. David Okafor</div>
              <div style={{ fontSize: 13, color: COLORS.slate }}>General Practice · Internal Medicine</div>
            </div>
          </div>
          {[["Email", "d.okafor@whatsappmd.com"], ["Phone", "+1 (512) 555-0192"], ["NPI", "1234567890"], ["Languages", "English, Yoruba"], ["Bio", "Board-certified GP with 12 years experience."]].map(([k, v]) => (
            <div key={k} style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: COLORS.soft, fontWeight: 600, marginBottom: 2 }}>{k}</div>
              <div style={{ fontSize: 13, color: COLORS.dark }}>{v}</div>
            </div>
          ))}
        </div>

        {/* License renewal */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark, marginBottom: 12 }}>KYC & Verification</div>
            {[["Government ID", "approved"], ["Medical License", "approved"], ["Degree Certificate", "approved"], ["NPI Verification", "approved"], ["DEA Number", "pending_review"]].map(([item, status]) => (
              <div key={item} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                <span style={{ fontSize: 13, color: COLORS.dark }}>{item}</span>
                <Badge text={status === "approved" ? "Approved" : "Pending Review"} color={status === "approved" ? COLORS.emerald : COLORS.amber} bg={status === "approved" ? COLORS.emeraldLight : COLORS.amberLight} />
              </div>
            ))}
          </div>
          <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark, marginBottom: 12 }}>Availability</div>
            <div style={{ display: "flex", gap: 10 }}>
              {["Available", "Busy", "Off Duty"].map((s) => (
                <button key={s} style={{ padding: "8px 16px", borderRadius: 8, border: `1px solid ${s === "Available" ? COLORS.emerald : COLORS.border}`, background: s === "Available" ? COLORS.emeraldLight : COLORS.bg, color: s === "Available" ? COLORS.emerald : COLORS.slate, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{s}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState("home");
  const [selectedConsultation, setSelectedConsultation] = useState(null);

  const openConsultation = (c) => {
    setSelectedConsultation(c);
    setActiveNav("consultation_detail");
  };

  const renderContent = () => {
    if (activeNav === "consultation_detail" && selectedConsultation) {
      return <ConsultationDetail consultation={selectedConsultation} onBack={() => { setSelectedConsultation(null); setActiveNav("inbox"); }} />;
    }
    switch (activeNav) {
      case "home": return <HomeView />;
      case "inbox": return <InboxView onOpenConsultation={openConsultation} />;
      case "prescriptions": return <PrescriptionsView />;
      case "wallet": return <WalletView />;
      case "settings": return <SettingsView />;
      default: return <div style={{ padding: 40, color: COLORS.slate, fontSize: 14 }}>Coming soon</div>;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: COLORS.bg, overflow: "hidden" }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: COLORS.surface, borderRight: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        {/* Logo */}
        <div style={{ padding: "20px 20px 16px", borderBottom: `1px solid ${COLORS.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: COLORS.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🩺</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 13, color: COLORS.dark }}>WhatsAppMD</div>
              <div style={{ fontSize: 10, color: COLORS.soft }}>Doctor Portal</div>
            </div>
          </div>
        </div>

        {/* Doctor badge */}
        <div style={{ margin: "12px 12px 0", background: COLORS.bg, borderRadius: 10, padding: "10px 12px", display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: COLORS.primaryLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, color: COLORS.primary }}>DO</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.dark }}>Dr. Okafor</div>
            <div style={{ fontSize: 10, color: COLORS.emerald, fontWeight: 600 }}>● Available</div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 10px", display: "flex", flexDirection: "column", gap: 2 }}>
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id || (activeNav === "consultation_detail" && item.id === "inbox");
            return (
              <button key={item.id} onClick={() => setActiveNav(item.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: "none", background: isActive ? COLORS.primaryLight : "none", color: isActive ? COLORS.primary : COLORS.slate, fontSize: 13, fontWeight: isActive ? 700 : 500, cursor: "pointer", textAlign: "left", width: "100%", transition: "background 0.15s" }}>
                <span style={{ fontSize: 15 }}>{item.icon}</span>
                {item.label}
                {item.id === "inbox" && (
                  <span style={{ marginLeft: "auto", background: COLORS.red, color: "#fff", fontSize: 10, fontWeight: 700, borderRadius: 10, padding: "1px 6px" }}>3</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div style={{ padding: "12px 10px", borderTop: `1px solid ${COLORS.border}` }}>
          <button style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: "none", background: "none", color: COLORS.soft, fontSize: 13, cursor: "pointer", width: "100%" }}>
            <span>🚪</span> Log out
          </button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {renderContent()}
      </div>
    </div>
  );
}
