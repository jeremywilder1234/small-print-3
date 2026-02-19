import { useState, useRef, useCallback, useEffect, createContext, useContext } from "react";

const API_MODEL = "claude-sonnet-4-20250514";
const C = {
  navy: "#1C2B3A", blue: "#2E5C8A", warmBg: "#F8F6F1", cardBg: "#FFFFFF", cream: "#FDF9F3",
  accent: "#E8853D", accentLight: "#FFF0E3", accentDark: "#C46E2A",
  sage: "#3D8B6A", sageBg: "#EDF7F1", coral: "#D94F3D", coralBg: "#FEF0ED",
  amber: "#C4880D", amberBg: "#FFF7E6", skyBlue: "#3B82C4", skyBg: "#EEF4FB",
  slate: "#5A6578", border: "#E8E3DA", muted: "#9CA3AF",
  purple: "#7C5CE7", purpleBg: "#F3EFFE",
};
const ft = "'Plus Jakarta Sans', sans-serif";
const fd = "'Bricolage Grotesque', sans-serif";
const mono = "'IBM Plex Mono', monospace";

/* ═══ ACCESSIBILITY CONTEXT ═══ */
const AccCtx = createContext({ s: 1, hc: false, speak: () => {} });
function useAcc() { return useContext(AccCtx); }
function sz(base) { const { s } = useAcc(); return Math.round(base * s); }

/* ═══ ACCESSIBILITY PANEL ═══ */
function AccessPanel({ scale, setScale, highContrast, setHighContrast, autoRead, setAutoRead, largeTouch, setLargeTouch, slowAnimations, setSlowAnimations }) {
  const [open, setOpen] = useState(false);
  const { s } = useAcc();
  return <>
    <button onClick={() => setOpen(!open)} aria-label="Accessibility settings" style={{ position: "fixed", bottom: 20, right: 20, zIndex: 200, width: 52, height: 52, borderRadius: "50%", background: C.navy, color: "#fff", border: "3px solid #fff", boxShadow: "0 4px 20px rgba(0,0,0,0.25)", cursor: "pointer", fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>👁️</button>
    {open && <div style={{ position: "fixed", bottom: 80, right: 20, zIndex: 200, width: 320, background: C.cardBg, borderRadius: 20, boxShadow: "0 10px 40px rgba(0,0,0,0.2)", border: `2px solid ${C.border}`, padding: 24, maxHeight: "80vh", overflowY: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <h3 style={{ fontFamily: fd, fontSize: sz(18), fontWeight: 700, color: C.navy, margin: 0 }}>♿ Accessibility</h3>
        <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: C.muted }}>✕</button>
      </div>

      {/* Text Size */}
      <div style={{ marginBottom: 18 }}>
        <label style={{ fontFamily: ft, fontSize: sz(13), fontWeight: 700, color: C.navy, display: "block", marginBottom: 6 }}>📏 Text Size</label>
        <div style={{ display: "flex", gap: 6 }}>
          {[{ v: 1, l: "Normal" }, { v: 1.25, l: "Large" }, { v: 1.5, l: "Extra Large" }].map(x => (
            <button key={x.v} onClick={() => setScale(x.v)} style={{ flex: 1, padding: "10px 8px", borderRadius: 10, border: scale === x.v ? `2px solid ${C.accent}` : `2px solid ${C.border}`, background: scale === x.v ? C.accentLight : C.cardBg, fontFamily: ft, fontSize: sz(11), fontWeight: scale === x.v ? 700 : 500, color: C.navy, cursor: "pointer" }}>{x.l}</button>
          ))}
        </div>
        <p style={{ fontFamily: ft, fontSize: sz(11), color: C.muted, margin: "6px 0 0" }}>Preview: <span style={{ fontSize: sz(14) }}>This is how text will look</span></p>
      </div>

      {/* High Contrast */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, padding: "10px 14px", background: C.cream, borderRadius: 12 }}>
        <div><div style={{ fontFamily: ft, fontSize: sz(13), fontWeight: 700, color: C.navy }}>🔲 High Contrast</div><div style={{ fontFamily: ft, fontSize: sz(10), color: C.muted }}>Bolder text, stronger colours</div></div>
        <button onClick={() => setHighContrast(!highContrast)} style={{ width: 48, height: 26, borderRadius: 13, border: "none", background: highContrast ? C.sage : "#DDD", cursor: "pointer", position: "relative" }}><div style={{ width: 22, height: 22, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, left: highContrast ? 24 : 2, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} /></button>
      </div>

      {/* Auto-Read */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, padding: "10px 14px", background: C.cream, borderRadius: 12 }}>
        <div><div style={{ fontFamily: ft, fontSize: sz(13), fontWeight: 700, color: C.navy }}>🔊 Auto-Read Results</div><div style={{ fontFamily: ft, fontSize: sz(10), color: C.muted }}>Read findings aloud automatically</div></div>
        <button onClick={() => setAutoRead(!autoRead)} style={{ width: 48, height: 26, borderRadius: 13, border: "none", background: autoRead ? C.sage : "#DDD", cursor: "pointer", position: "relative" }}><div style={{ width: 22, height: 22, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, left: autoRead ? 24 : 2, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} /></button>
      </div>

      {/* Large Touch Targets */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, padding: "10px 14px", background: C.cream, borderRadius: 12 }}>
        <div><div style={{ fontFamily: ft, fontSize: sz(13), fontWeight: 700, color: C.navy }}>👆 Bigger Buttons</div><div style={{ fontFamily: ft, fontSize: sz(10), color: C.muted }}>Easier to tap on phone/tablet</div></div>
        <button onClick={() => setLargeTouch(!largeTouch)} style={{ width: 48, height: 26, borderRadius: 13, border: "none", background: largeTouch ? C.sage : "#DDD", cursor: "pointer", position: "relative" }}><div style={{ width: 22, height: 22, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, left: largeTouch ? 24 : 2, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} /></button>
      </div>

      {/* Slow Animations */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, padding: "10px 14px", background: C.cream, borderRadius: 12 }}>
        <div><div style={{ fontFamily: ft, fontSize: sz(13), fontWeight: 700, color: C.navy }}>🐢 Reduce Motion</div><div style={{ fontFamily: ft, fontSize: sz(10), color: C.muted }}>Less animation, calmer feel</div></div>
        <button onClick={() => setSlowAnimations(!slowAnimations)} style={{ width: 48, height: 26, borderRadius: 13, border: "none", background: slowAnimations ? C.sage : "#DDD", cursor: "pointer", position: "relative" }}><div style={{ width: 22, height: 22, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, left: slowAnimations ? 24 : 2, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} /></button>
      </div>

      {/* Quick presets */}
      <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14, marginTop: 4 }}>
        <p style={{ fontFamily: ft, fontSize: sz(11), fontWeight: 700, color: C.navy, margin: "0 0 8px" }}>Quick presets:</p>
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={() => { setScale(1); setHighContrast(false); setAutoRead(false); setLargeTouch(false); setSlowAnimations(false); }} style={{ flex: 1, padding: "8px", borderRadius: 10, border: `1px solid ${C.border}`, background: C.cardBg, fontFamily: ft, fontSize: sz(11), cursor: "pointer", color: C.navy }}>Default</button>
          <button onClick={() => { setScale(1.25); setHighContrast(true); setAutoRead(false); setLargeTouch(true); setSlowAnimations(false); }} style={{ flex: 1, padding: "8px", borderRadius: 10, border: `1px solid ${C.accent}`, background: C.accentLight, fontFamily: ft, fontSize: sz(11), cursor: "pointer", color: C.navy, fontWeight: 600 }}>60+</button>
          <button onClick={() => { setScale(1.5); setHighContrast(true); setAutoRead(true); setLargeTouch(true); setSlowAnimations(true); }} style={{ flex: 1, padding: "8px", borderRadius: 10, border: `1px solid ${C.sage}`, background: C.sageBg, fontFamily: ft, fontSize: sz(11), cursor: "pointer", color: C.navy, fontWeight: 600 }}>Vision+</button>
        </div>
      </div>
    </div>}
  </>;
}

/* ═══ SHARED COMPONENTS ═══ */
function RiskTag({ level }) {
  const { s, hc } = useAcc();
  const m = { high: { bg: C.coralBg, c: C.coral, l: "⚠️ Needs Attention" }, medium: { bg: C.amberBg, c: C.amber, l: "🔍 Worth Checking" }, low: { bg: C.sageBg, c: C.sage, l: "✅ Looks Fine" }, info: { bg: C.skyBg, c: C.skyBlue, l: "ℹ️ Good to Know" } }[level] || { bg: C.skyBg, c: C.skyBlue, l: "ℹ️" };
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: m.bg, color: m.c, padding: `${4*s}px ${12*s}px`, borderRadius: 20, fontSize: sz(12), fontWeight: hc ? 800 : 600, fontFamily: ft }}>{m.l}</span>;
}
function ConfBadge({ score }) { const { s } = useAcc(); const pct = Math.round(score * 100); const color = pct >= 85 ? C.sage : pct >= 65 ? C.amber : C.coral; return <span title="Confidence" style={{ fontSize: sz(11), fontFamily: ft, fontWeight: 600, color, background: `${color}18`, padding: `2px ${8*s}px`, borderRadius: 10 }}>🎯 {pct}%</span>; }
function FairBadge({ normal }) { const { s } = useAcc(); if (normal == null) return null; return normal ? <span style={{ fontSize: sz(11), fontFamily: ft, fontWeight: 600, color: C.sage, background: C.sageBg, padding: `2px ${8*s}px`, borderRadius: 10 }}>📋 Standard</span> : <span style={{ fontSize: sz(11), fontFamily: ft, fontWeight: 600, color: C.coral, background: C.coralBg, padding: `2px ${8*s}px`, borderRadius: 10 }}>⚡ Unusual</span>; }
function Btn({ children, onClick, variant = "primary", disabled, style: st, small }) {
  const { s, lt } = useAcc();
  const base = { border: "none", borderRadius: 14, fontFamily: ft, cursor: disabled ? "not-allowed" : "pointer", transition: "all 0.2s", opacity: disabled ? 0.5 : 1 };
  const pad = lt ? (small ? "14px 24px" : "18px 40px") : (small ? `${9*s}px ${18*s}px` : `${14*s}px ${32*s}px`);
  const fsz = small ? sz(13) : sz(15);
  const v = { primary: { background: `linear-gradient(135deg, ${C.accent}, ${C.accentDark})`, color: "#fff", boxShadow: "0 4px 18px rgba(232,133,61,0.3)" }, secondary: { background: "transparent", color: C.blue, border: `2px solid ${C.blue}` }, ghost: { background: "transparent", color: C.slate }, dark: { background: C.navy, color: "#fff" }, outline: { background: "transparent", color: C.accent, border: `2px solid ${C.accent}` }, sage: { background: C.sage, color: "#fff" } };
  return <button onClick={onClick} disabled={disabled} style={{ ...base, padding: pad, fontSize: fsz, fontWeight: 700, ...v[variant], ...st }}>{children}</button>;
}
function Card({ children, style: st }) { return <div style={{ background: C.cardBg, borderRadius: 18, padding: 28, border: `1px solid ${C.border}`, boxShadow: "0 1px 4px rgba(0,0,0,0.03)", ...st }}>{children}</div>; }
function Dots({ current, total }) { const { s } = useAcc(); return <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 28 }}>{Array.from({ length: total }, (_, i) => <div key={i} style={{ height: 5 * s, borderRadius: 5, transition: "all 0.4s", width: i === current ? 44 : 18, background: i <= current ? C.accent : "#DDD8CF" }} />)}</div>; }
function Stars({ rating }) { const { s } = useAcc(); return <span style={{ display: "inline-flex", gap: 1 }}>{[1,2,3,4,5].map(i => <span key={i} style={{ color: i <= Math.round(rating) ? "#F5B731" : "#DDD", fontSize: sz(14) }}>★</span>)}</span>; }
function Section({ children, delay = 0 }) { const { sa } = useAcc(); const [v, setV] = useState(false); useEffect(() => { const t = setTimeout(() => setV(true), sa ? 0 : delay); return () => clearTimeout(t); }, [delay, sa]); return <div style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(12px)", transition: sa ? "none" : "all 0.4s ease" }}>{children}</div>; }
function SpeakBtn({ text, label }) {
  const [on, setOn] = useState(false);
  const speak = () => { if (on) { window.speechSynthesis.cancel(); setOn(false); return; } const u = new SpeechSynthesisUtterance(text); u.rate = 0.85; u.onend = () => setOn(false); setOn(true); window.speechSynthesis.speak(u); };
  return <button onClick={speak} aria-label={label || "Read aloud"} title={label || "Read aloud"} style={{ background: "none", border: `1px solid ${on ? C.accent : C.border}`, borderRadius: 8, padding: "4px 8px", cursor: "pointer", fontSize: sz(12), color: on ? C.accent : C.muted }}>{on ? "⏹" : "🔊"}</button>;
}

/* ═══ RISK SCORE GAUGE ═══ */
function RiskScore({ score }) {
  const { s, hc } = useAcc();
  const color = score >= 75 ? C.sage : score >= 50 ? C.amber : C.coral;
  const label = score >= 75 ? "Good" : score >= 50 ? "Fair" : "Risky";
  const circ = 2 * Math.PI * 54; const off = circ - (score / 100) * circ;
  return <div style={{ textAlign: "center", marginBottom: 20 }}>
    <div style={{ position: "relative", width: 140, height: 140, margin: "0 auto" }}>
      <svg width="140" height="140" viewBox="0 0 140 140"><circle cx="70" cy="70" r="54" fill="none" stroke="#EEE" strokeWidth="12" /><circle cx="70" cy="70" r="54" fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={off} transform="rotate(-90 70 70)" style={{ transition: "stroke-dashoffset 1s ease" }} /></svg>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}><div style={{ fontFamily: fd, fontSize: sz(36), fontWeight: 800, color }}>{score}</div><div style={{ fontFamily: ft, fontSize: sz(11), fontWeight: 600, color: C.muted }}>/100</div></div>
    </div>
    <div style={{ fontFamily: fd, fontSize: sz(16), fontWeight: 700, color, marginTop: 6 }}>{label}</div>
    <p style={{ fontFamily: ft, fontSize: sz(12), color: C.muted, margin: "2px 0 0" }}>Document Health Score</p>
  </div>;
}

/* ═══ PDF & IMAGE ═══ */
async function extractPdf(file) {
  if (!window.pdfjsLib) { await new Promise((r, j) => { const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"; s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"; r(); }; s.onerror = j; document.head.appendChild(s); }); }
  const buf = await file.arrayBuffer(); const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
  let t = ""; for (let i = 1; i <= pdf.numPages; i++) { const p = await pdf.getPage(i); const c = await p.getTextContent(); t += c.items.map(x => x.str).join(" ") + "\n\n"; } return t.trim();
}
async function extractFromImage(file) {
  const base64 = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result.split(",")[1]); r.onerror = rej; r.readAsDataURL(file); });
  const resp = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: API_MODEL, max_tokens: 4000, messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: file.type || "image/jpeg", data: base64 } }, { type: "text", text: "Extract ALL text from this document image. Return only the raw text. No commentary." }] }] }) });
  const data = await resp.json(); return data.content?.map(b => b.type === "text" ? b.text : "").join("") || "";
}

/* ═══ REPORT ═══ */
function generateReport(analysis, config) {
  const now = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  let r = `SMALL PRINT — DOCUMENT REVIEW\nDate: ${now} | Location: ${config.region || ""} ${(config.country || "").toUpperCase()} | Score: ${analysis.riskScore || "N/A"}/100\n\nSUMMARY: ${analysis.summary}\n`;
  if (analysis.executionReady) r += `\nREADINESS: ${analysis.executionReady}`;
  if (analysis.doNothingConsequence) r += `\nIF YOU DO NOTHING: ${analysis.doNothingConsequence}`;
  if (analysis.moneyBreakdown) { const m = analysis.moneyBreakdown; r += "\n\nMONEY:"; if (m.totalCost) r += ` Total: ${m.totalCost}.`; if (m.monthlyPayment) r += ` Monthly: ${m.monthlyPayment}.`; if (m.hiddenFees?.length) r += ` Hidden: ${m.hiddenFees.join(", ")}.`; if (m.summary) r += ` ${m.summary}`; }
  if (analysis.keyDates?.length) { r += "\n\nKEY DATES:"; analysis.keyDates.forEach(d => r += `\n• ${d.date}: ${d.description}${d.consequence ? " — " + d.consequence : ""}`); }
  if (analysis.clauses?.length) { r += "\n\nFINDINGS:"; analysis.clauses.forEach((c, i) => { r += `\n\n${i+1}. ${c.title} [${(c.risk||"info").toUpperCase()}]${c.confidence ? " (" + Math.round(c.confidence*100) + "%)" : ""}${c.isNormal === false ? " UNUSUAL" : ""}\n  ${c.explanation}`; if (c.concern) r += `\n  Concern: ${c.concern}`; if (c.suggestion) r += `\n  Action: ${c.suggestion}`; if (c.fixedClause) r += `\n  Suggested fix: ${c.fixedClause}`; }); }
  if (analysis.suggestedReplies?.length) { r += "\n\nREPLIES:"; analysis.suggestedReplies.forEach(x => r += `\n\n[${x.purpose}] (${x.tone||"polite"})\n${x.message}`); }
  if (analysis.nextSteps?.length) { r += "\n\nNEXT STEPS:"; analysis.nextSteps.forEach((s, i) => r += `\n${i+1}. ${s}`); }
  r += "\n\n---\nSmall Print — Read Before You Sign. Not legal or financial advice.\n"; return r;
}

/* ═══ WIDGETS ═══ */
function RiskDashboard({ analysis }) {
  const { s, hc } = useAcc(); const cl = analysis.clauses || []; const counts = { high: 0, medium: 0, low: 0, info: 0 };
  cl.forEach(c => { counts[c.risk] = (counts[c.risk] || 0) + 1; }); const total = cl.length || 1;
  return <Card style={{ marginBottom: 20, padding: `${20*s}px ${24*s}px` }}>
    <h4 style={{ fontFamily: fd, fontSize: sz(16), fontWeight: 700, color: C.navy, margin: `0 0 ${14*s}px` }}>📊 At a Glance</h4>
    <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
      {[{ k: "high", l: "Attention", c: C.coral, bg: C.coralBg }, { k: "medium", l: "Checking", c: C.amber, bg: C.amberBg }, { k: "low", l: "Fine", c: C.sage, bg: C.sageBg }, { k: "info", l: "Info", c: C.skyBlue, bg: C.skyBg }].map(x => <div key={x.k} style={{ flex: 1, textAlign: "center", padding: `${10*s}px 6px`, borderRadius: 12, background: x.bg }}><div style={{ fontFamily: fd, fontSize: sz(22), fontWeight: 800, color: x.c }}>{counts[x.k]}</div><div style={{ fontFamily: ft, fontSize: sz(10), color: x.c, fontWeight: hc ? 800 : 600 }}>{x.l}</div></div>)}
    </div>
    <div style={{ display: "flex", height: 7 * s, borderRadius: 7, overflow: "hidden", background: "#EEE" }}>
      {counts.high > 0 && <div style={{ width: `${(counts.high/total)*100}%`, background: C.coral }} />}
      {counts.medium > 0 && <div style={{ width: `${(counts.medium/total)*100}%`, background: C.amber }} />}
      {counts.low > 0 && <div style={{ width: `${(counts.low/total)*100}%`, background: C.sage }} />}
      {counts.info > 0 && <div style={{ width: `${(counts.info/total)*100}%`, background: C.skyBlue }} />}
    </div>
  </Card>;
}
function KeyDates({ dates, docType }) {
  const { s, lt } = useAcc();
  const [added, setAdded] = useState({});
  if (!dates?.length) return null;

  /* Generate .ics file for any calendar app */
  const makeICS = (d, isAlert) => {
    const title = isAlert ? `⚠️ Small Print Alert: ${d.description}` : `📅 ${d.description}`;
    const desc = `${d.description}${d.consequence ? "\\n\\nIf you miss this: " + d.consequence : ""}\\n\\nReviewed by Small Print`;
    let dtStart, dtEnd;
    if (d.isoDate && /^\d{4}-\d{2}-\d{2}$/.test(d.isoDate)) {
      if (isAlert) {
        /* Alert 3 days before the actual date */
        const dt = new Date(d.isoDate); dt.setDate(dt.getDate() - 3);
        dtStart = dt.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
        const dtE = new Date(dt); dtE.setHours(dtE.getHours() + 1);
        dtEnd = dtE.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      } else {
        dtStart = d.isoDate.replace(/-/g, "");
        dtEnd = dtStart;
      }
    } else {
      /* Fallback: use today + 30 days as a placeholder */
      const dt = new Date(); dt.setDate(dt.getDate() + 30);
      dtStart = dt.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      const dtE = new Date(dt); dtE.setHours(dtE.getHours() + 1);
      dtEnd = dtE.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    }
    const isAllDay = !isAlert && d.isoDate && /^\d{4}-\d{2}-\d{2}$/.test(d.isoDate);
    const alarm = isAlert ? "" : "BEGIN:VALARM\nTRIGGER:-P3D\nACTION:DISPLAY\nDESCRIPTION:Small Print Reminder: " + d.description + "\nEND:VALARM\n";
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Small Print//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `DTSTART${isAllDay ? ";VALUE=DATE" : ""}:${dtStart}`,
      ...(isAllDay ? [`DTEND;VALUE=DATE:${dtEnd}`] : [`DTEND:${dtEnd}`]),
      `SUMMARY:${title}`,
      `DESCRIPTION:${desc}`,
      `UID:smallprint-${Date.now()}-${Math.random().toString(36).slice(2)}@smallprint.app`,
      alarm,
      "END:VEVENT", "END:VCALENDAR"
    ].join("\n");
    return ics;
  };

  const download = (d, i, isAlert) => {
    const ics = makeICS(d, isAlert);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url;
    a.download = `SmallPrint-${isAlert ? "Alert" : "Date"}-${i + 1}.ics`; a.click();
    URL.revokeObjectURL(url);
    setAdded(p => ({ ...p, [`${isAlert ? "a" : "c"}${i}`]: true }));
    setTimeout(() => setAdded(p => ({ ...p, [`${isAlert ? "a" : "c"}${i}`]: false })), 3000);
  };

  const addAll = () => {
    const events = dates.map((d, i) => makeICS(d, false)).join("\n");
    /* Combine into one multi-event ICS */
    const combined = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Small Print//EN\nCALSCALE:GREGORIAN\nMETHOD:PUBLISH\n" +
      dates.map((d, i) => {
        const title = `📅 ${d.description}`;
        const desc = `${d.description}${d.consequence ? "\\nIf missed: " + d.consequence : ""}\\nSmall Print`;
        let dtS; const isAllDay = d.isoDate && /^\d{4}-\d{2}-\d{2}$/.test(d.isoDate);
        if (isAllDay) { dtS = d.isoDate.replace(/-/g, ""); }
        else { const dt = new Date(); dt.setDate(dt.getDate() + 30 + i); dtS = dt.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"; }
        return `BEGIN:VEVENT\nDTSTART${isAllDay ? ";VALUE=DATE" : ""}:${dtS}\n${isAllDay ? `DTEND;VALUE=DATE:${dtS}` : `DTEND:${dtS}`}\nSUMMARY:${title}\nDESCRIPTION:${desc}\nUID:sp-${Date.now()}-${i}@smallprint.app\nBEGIN:VALARM\nTRIGGER:-P3D\nACTION:DISPLAY\nDESCRIPTION:${d.description}\nEND:VALARM\nEND:VEVENT`;
      }).join("\n") + "\nEND:VCALENDAR";
    const blob = new Blob([combined], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "SmallPrint-All-Dates.ics"; a.click();
    URL.revokeObjectURL(url);
  };

  return <Card style={{ marginBottom: 20, padding: `${22*s}px`, background: "#FFFCF5", border: "1px solid #F0E6C8" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12*s, flexWrap: "wrap", gap: 6 }}>
      <h4 style={{ fontFamily: fd, fontSize: sz(17), fontWeight: 700, color: C.navy, margin: 0 }}>📅 Key Dates & Deadlines</h4>
      {dates.length > 1 && <button onClick={addAll} style={{ background: C.navy, color: "#fff", border: "none", borderRadius: 10, padding: `${lt ? 8 : 5}px ${lt ? 14 : 10}px`, fontFamily: ft, fontSize: sz(10), fontWeight: 600, cursor: "pointer" }}>📅 Add All to Calendar</button>}
    </div>
    {dates.map((d, i) => <div key={i} style={{ marginBottom: 12, padding: `${10*s}px ${12*s}px`, background: C.cardBg, borderRadius: 12, border: `1px solid ${d.urgent ? "#F0B0A8" : C.border}` }}>
      <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
        <div style={{ background: d.urgent ? C.coralBg : C.accentLight, borderRadius: 10, padding: `${6*s}px ${10*s}px`, minWidth: 70, textAlign: "center", flexShrink: 0 }}>
          <div style={{ fontFamily: fd, fontSize: sz(13), fontWeight: 700, color: d.urgent ? C.coral : C.accent }}>{d.date}</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: ft, fontSize: sz(13), fontWeight: 600, color: C.navy }}>{d.description}</div>
          {d.consequence && <div style={{ fontFamily: ft, fontSize: sz(11), color: C.coral, marginTop: 2 }}>⚠️ {d.consequence}</div>}
        </div>
      </div>
      <div style={{ display: "flex", gap: 5, marginTop: 8, flexWrap: "wrap" }}>
        <button onClick={() => download(d, i, false)} style={{ background: added[`c${i}`] ? C.sage : C.skyBg, color: added[`c${i}`] ? "#fff" : C.skyBlue, border: `1px solid ${added[`c${i}`] ? C.sage : "#B8D4F0"}`, borderRadius: 8, padding: `${lt ? 7 : 4}px ${lt ? 12 : 8}px`, fontFamily: ft, fontSize: sz(10), fontWeight: 600, cursor: "pointer" }}>
          {added[`c${i}`] ? "✓ Added!" : "📅 Add to Calendar"}
        </button>
        <button onClick={() => download(d, i, true)} style={{ background: added[`a${i}`] ? C.amber : C.amberBg, color: added[`a${i}`] ? "#fff" : C.amber, border: `1px solid ${added[`a${i}`] ? C.amber : "#FFE4A0"}`, borderRadius: 8, padding: `${lt ? 7 : 4}px ${lt ? 12 : 8}px`, fontFamily: ft, fontSize: sz(10), fontWeight: 600, cursor: "pointer" }}>
          {added[`a${i}`] ? "✓ Set!" : "🔔 Alert 3 Days Before"}
        </button>
      </div>
    </div>)}
    <p style={{ fontFamily: ft, fontSize: sz(10), color: C.muted, margin: `${8*s}px 0 0`, textAlign: "center" }}>Works with Google Calendar, Apple Calendar, Outlook & more</p>
  </Card>;
}
function MoneyBreakdown({ money }) { const { s, stu } = useAcc(); if (!money) return null; return <Card style={{ marginBottom: 20, padding: `${22*s}px`, background: "#F5FFF5", border: "1px solid #C0E8C0" }}><h4 style={{ fontFamily: fd, fontSize: sz(17), fontWeight: 700, color: C.navy, margin: `0 0 ${12*s}px` }}>💰 What You'll Actually Pay</h4><div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>{money.totalCost && <div style={{ flex: 1, minWidth: 100, background: C.cardBg, borderRadius: 12, padding: `${10*s}px`, border: `1px solid ${C.border}`, textAlign: "center" }}><div style={{ fontFamily: ft, fontSize: sz(10), color: C.muted }}>Total</div><div style={{ fontFamily: fd, fontSize: sz(18), fontWeight: 800, color: C.navy }}>{money.totalCost}</div></div>}{money.monthlyPayment && <div style={{ flex: 1, minWidth: 100, background: C.cardBg, borderRadius: 12, padding: `${10*s}px`, border: `1px solid ${C.border}`, textAlign: "center" }}><div style={{ fontFamily: ft, fontSize: sz(10), color: C.muted }}>Monthly</div><div style={{ fontFamily: fd, fontSize: sz(18), fontWeight: 800, color: C.sage }}>{money.monthlyPayment}</div></div>}{money.deposit && <div style={{ flex: 1, minWidth: 100, background: C.cardBg, borderRadius: 12, padding: `${10*s}px`, border: `1px solid ${C.border}`, textAlign: "center" }}><div style={{ fontFamily: ft, fontSize: sz(10), color: C.muted }}>Upfront</div><div style={{ fontFamily: fd, fontSize: sz(18), fontWeight: 800, color: C.amber }}>{money.deposit}</div></div>}</div>{money.hiddenFees?.length > 0 && <div style={{ background: C.coralBg, borderRadius: 10, padding: `${10*s}px 14px`, marginBottom: 10 }}><div style={{ fontFamily: ft, fontSize: sz(13), fontWeight: 700, color: C.coral, marginBottom: 4 }}>🚩 Hidden Fees:</div>{money.hiddenFees.map((f, i) => <div key={i} style={{ fontFamily: ft, fontSize: sz(12), color: "#8B3A2E" }}>• {f}</div>)}</div>}{money.summary && <p style={{ fontFamily: ft, fontSize: sz(13), color: C.slate, margin: "0 0 6px" }}>{money.summary}</p>}{stu && money.studentBudgetNote && <div style={{ background: "#E8F5E9", borderRadius: 10, padding: `${8*s}px 12px`, border: "1px solid #A5D6A7" }}><p style={{ fontFamily: ft, fontSize: sz(12), color: "#2E7D32", margin: 0, fontWeight: 600 }}>🎓 In student terms: {money.studentBudgetNote}</p></div>}</Card>; }

/* ═══ JARGON BUSTER (Student Mode) ═══ */
function JargonBuster({ terms }) {
  const { s } = useAcc(); const [open, setOpen] = useState(true);
  if (!terms?.length) return null;
  return <Card style={{ marginBottom: 16, padding: `${18*s}px`, background: "#E8F5E9", border: "1px solid #A5D6A7" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }} onClick={() => setOpen(!open)}>
      <h4 style={{ fontFamily: fd, fontSize: sz(16), fontWeight: 700, color: "#2E7D32", margin: 0 }}>📖 Jargon Buster</h4>
      <span style={{ fontFamily: ft, fontSize: sz(11), color: "#4E7D4E", fontWeight: 600 }}>{open ? "Hide ▲" : `Show ${terms.length} terms ▼`}</span>
    </div>
    <p style={{ fontFamily: ft, fontSize: sz(11), color: "#4E7D4E", margin: "4px 0 0" }}>Words in your document explained simply</p>
    {open && <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
      {terms.map((t, i) => <div key={i} style={{ background: "#fff", borderRadius: 10, padding: `${8*s}px ${10*s}px`, border: "1px solid #C8E6C9" }}>
        <div style={{ fontFamily: fd, fontSize: sz(13), fontWeight: 700, color: "#1B5E20" }}>{t.term}</div>
        <div style={{ fontFamily: ft, fontSize: sz(11), color: "#4E7D4E", lineHeight: 1.5 }}>{t.meaning}</div>
      </div>)}
    </div>}
  </Card>;
}

/* ═══ STUDENT TIPS CARD ═══ */
function StudentTipCard({ tip, example }) {
  const { s } = useAcc();
  if (!tip && !example) return null;
  return <div style={{ marginTop: 6 }}>
    {example && <div style={{ background: "#FFF3E0", borderRadius: 8, padding: `${6*s}px ${10*s}px`, marginBottom: 4, border: "1px solid #FFE0B2" }}>
      <span style={{ fontFamily: ft, fontSize: sz(11), color: "#E65100", fontWeight: 600 }}>💡 Real life: </span>
      <span style={{ fontFamily: ft, fontSize: sz(11), color: "#BF360C" }}>{example}</span>
    </div>}
    {tip && <div style={{ background: "#E8F5E9", borderRadius: 8, padding: `${6*s}px ${10*s}px`, border: "1px solid #C8E6C9" }}>
      <span style={{ fontFamily: ft, fontSize: sz(11), color: "#2E7D32", fontWeight: 600 }}>🎓 Student tip: </span>
      <span style={{ fontFamily: ft, fontSize: sz(11), color: "#1B5E20" }}>{tip}</span>
    </div>}
  </div>;
}

/* ═══ PROFESSIONALS ═══ */
function getPros(country, region, docType) {
  const loc = region || (country === "uk" ? "London" : "New York"); const cur = country === "uk" ? "£" : "$"; const pw = country === "uk" ? "Solicitor" : "Attorney";
  const P = {
    rental: { title: "Property Professionals", why: "Negotiate better terms and protect your deposit.", match: "Matched: rental/lease.", pros: [
      { name: "Sarah Mitchell", ini: "SM", role: `Property ${pw}`, spec: "Tenancy & Leases", firm: country === "uk" ? "Mitchell & Co" : "Mitchell & Associates", city: loc, rating: 4.9, reviews: 156, rate: `${cur}${country === "uk" ? 120 : 175}/hr`, phone: country === "uk" ? "020 7946 0123" : "(555) 234-8901", bio: "15 years helping tenants and landlords.", badges: ["Top Rated", "Free Consult"], revs: [{ t: "Found unfair terms the agency snuck in.", a: "James W.", r: 5 }] },
      { name: "Marcus Johnson", ini: "MJ", role: "Tenant Advocate", spec: "Disputes", firm: country === "uk" ? "HomeGuard" : "Guardian Property", city: loc, rating: 4.7, reviews: 203, rate: "Free assessment", phone: country === "uk" ? "020 8123 4567" : "(555) 567-2345", bio: "Helps tenants negotiate better.", badges: ["Free"], revs: [{ t: "Negotiated a fairer lease.", a: "Rachel F.", r: 5 }] },
    ]},
    bill: { title: "Consumer Advocates", why: "Dispute charges and recover money.", match: "Matched: bill.", pros: [{ name: "Patricia Gonzalez", ini: "PG", role: "Consumer Advocate", spec: "Bill Disputes", firm: country === "uk" ? "Consumer Voice UK" : "Fair Billing", city: loc, rating: 4.8, reviews: 312, rate: "No win, no fee", phone: country === "uk" ? "0800 123 4567" : "(555) 890-1234", bio: `Recovered ${cur}2M+ for clients.`, badges: ["No Win No Fee"], revs: [{ t: "Bill reduced from £800 to £120.", a: "Thomas B.", r: 5 }] }] },
    employment: { title: "Employment Professionals", why: "Negotiate better terms, protect rights.", match: "Matched: employment.", pros: [{ name: "James Chen", ini: "JC", role: `Employment ${pw}`, spec: "Contracts & Rights", firm: country === "uk" ? "Chen Employment Law" : "Chen Legal", city: loc, rating: 4.8, reviews: 89, rate: `${cur}${country === "uk" ? 95 : 200}/hr`, phone: country === "uk" ? "0161 496 0789" : "(555) 567-3412", bio: "Former corporate counsel.", badges: ["Quick Response"], revs: [{ t: "Saved me from a terrible non-compete.", a: "Alex T.", r: 5 }] }] },
    car_finance: { title: "Auto Finance Specialists", why: "Spot hidden fees, unfair APR.", match: "Matched: vehicle finance.", pros: [{ name: "Robert Hayes", ini: "RH", role: "Auto Finance Expert", spec: country === "uk" ? "PCP, HP & Lease" : "Auto Loans", firm: country === "uk" ? "Motor Finance Claims" : "AutoFair", city: loc, rating: 4.7, reviews: 145, rate: "Free review", phone: country === "uk" ? "0800 567 8901" : "(555) 456-7890", bio: "Helped 500+ people.", badges: ["Free Review"], revs: [{ t: "Found GAP insurance I never agreed to.", a: "Mike D.", r: 5 }] }] },
    insurance: { title: "Insurance Professionals", why: "Independent — work for you.", match: "Matched: insurance.", pros: [{ name: "Sophie Williams", ini: "SW", role: "Independent Broker", spec: "All Insurance", firm: country === "uk" ? "Williams Independent" : "ClearView Insurance", city: loc, rating: 4.9, reviews: 178, rate: "Free — paid by insurers", phone: country === "uk" ? "0117 496 0456" : "(555) 678-9012", bio: "Compares 50+ policies.", badges: ["Independent", "Free"], revs: [{ t: "Better cover for LESS money.", a: "Chris A.", r: 5 }] }] },
    mortgage: { title: "Mortgage Advisors", why: "Save hundreds/month — usually free.", match: "Matched: mortgage.", pros: [{ name: "Emma Richardson", ini: "ER", role: country === "uk" ? "Mortgage Broker" : "Mortgage Advisor", spec: "Home Loans", firm: country === "uk" ? "Richardson Mortgages" : "HomeKey", city: loc, rating: 4.9, reviews: 221, rate: "Free", phone: country === "uk" ? "020 7946 0123" : "(555) 234-8901", bio: "Compares 90+ lenders.", badges: ["Top Rated", "Free"], revs: [{ t: "Saved us £180/month.", a: "James W.", r: 5 }] }] },
    phone: { title: "Telecoms Advisors", why: "Find exit routes, better deals.", match: "Matched: phone/utility.", pros: [{ name: "Kai Oduya", ini: "KO", role: "Switching Expert", spec: "Phone, Broadband & Energy", firm: country === "uk" ? "BillBuster UK" : "RateCut", city: loc, rating: 4.6, reviews: 432, rate: "Free", phone: country === "uk" ? "0800 234 5678" : "(555) 321-6543", bio: `Saves clients ${cur}300/yr.`, badges: ["Free"], revs: [{ t: "Got me out of a contract.", a: "Amy S.", r: 5 }] }] },
    membership: { title: "Consumer Specialists", why: "Cancel unfair memberships.", match: "Matched: membership.", pros: [{ name: "Lisa Thornton", ini: "LT", role: "Consumer Specialist", spec: "Cancellations", firm: country === "uk" ? "Consumer Shield" : "FairDeal", city: loc, rating: 4.7, reviews: 89, rate: `${cur}${country === "uk" ? 50 : 75} flat`, phone: country === "uk" ? "0800 345 6789" : "(555) 432-1098", bio: "Cancels unfair memberships.", badges: ["Flat Fee"], revs: [{ t: "Full refund from gym.", a: "Pete M.", r: 5 }] }] },
  };
  return P[docType] || { title: "Local Professionals", why: "Can finalize your document.", match: "Based on your document.", pros: [P.rental.pros[0]] };
}
function ProCard({ pro }) {
  const { s, hc, lt } = useAcc(); const [open, setOpen] = useState(false);
  const bg = ["#E8853D","#6B5CE7","#3D8B6A","#D94F3D","#3B82C4"][pro.ini.charCodeAt(0) % 5];
  return <Card style={{ marginBottom: 12, padding: 0, overflow: "hidden" }}>
    <div style={{ padding: `${lt ? 20 : 14}px ${lt ? 22 : 18}px` }}>
      <div style={{ display: "flex", gap: lt ? 14 : 10 }}>
        <div style={{ width: lt ? 60 : 50, height: lt ? 60 : 50, borderRadius: 13, background: `linear-gradient(135deg, ${bg}, ${bg}CC)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fd, fontSize: sz(16), fontWeight: 800, color: "#fff", flexShrink: 0 }}>{pro.ini}</div>
        <div style={{ flex: 1 }}>
          <h4 style={{ fontFamily: fd, fontSize: sz(14), fontWeight: 700, color: C.navy, margin: 0 }}>{pro.name}</h4>
          <p style={{ fontFamily: ft, fontSize: sz(11), color: C.accent, margin: 0, fontWeight: 600 }}>{pro.role} · {pro.spec}</p>
          <p style={{ fontFamily: ft, fontSize: sz(10), color: C.muted, margin: "2px 0 3px" }}>{pro.firm} · {pro.city}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 4, flexWrap: "wrap" }}>
            <Stars rating={pro.rating} /><span style={{ fontFamily: ft, fontSize: sz(11), fontWeight: 700, color: C.navy }}>{pro.rating}</span>
            <span style={{ fontFamily: ft, fontSize: sz(11), fontWeight: 700, color: C.sage, background: C.sageBg, padding: `1px ${7*s}px`, borderRadius: 6 }}>{pro.rate}</span>
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 6, alignItems: "center" }}>
        <span style={{ fontFamily: ft, fontSize: sz(11), color: C.navy, fontWeight: 600, background: C.cream, padding: `${5*s}px ${8*s}px`, borderRadius: 6 }}>📞 {pro.phone}</span>
        <button onClick={() => setOpen(!open)} style={{ marginLeft: "auto", background: "none", border: "none", fontFamily: ft, fontSize: sz(10), color: C.blue, cursor: "pointer", fontWeight: 600 }}>{open ? "Hide ▲" : "Reviews ▼"}</button>
      </div>
    </div>
    {open && <div style={{ background: C.cream, borderTop: `1px solid ${C.border}`, padding: `${10*s}px 18px` }}>{pro.revs.map((r, i) => <div key={i} style={{ marginBottom: 4, padding: `${6*s}px 10px`, background: C.cardBg, borderRadius: 7, border: `1px solid ${C.border}` }}><Stars rating={r.r} /><span style={{ fontFamily: ft, fontSize: sz(10), fontWeight: 600, color: C.navy, marginLeft: 4 }}>{r.a}</span><p style={{ fontFamily: ft, fontSize: sz(11), color: C.slate, margin: "2px 0 0", fontStyle: "italic" }}>"{r.t}"</p></div>)}</div>}
    <div style={{ padding: `${lt ? 12 : 8}px 18px`, background: C.accentLight, borderTop: "1px solid #F5D5B8", display: "flex", gap: 6, justifyContent: "flex-end" }}>
      <Btn small>📞 Request Call</Btn><Btn small variant="outline" style={{ borderRadius: 10 }}>📧 Send Document</Btn>
    </div>
  </Card>;
}
function Marketplace({ config }) { const { s } = useAcc(); const d = getPros(config.country, config.region, config.type); return <div style={{ marginTop: 20 }}><div style={{ marginBottom: 12, padding: `${16*s}px ${20*s}px`, background: C.accentLight, borderRadius: 14, border: "1px solid #F5D5B8" }}><h3 style={{ fontFamily: fd, fontSize: sz(18), fontWeight: 700, color: C.navy, margin: "0 0 3px" }}>👋 {d.title}</h3><p style={{ fontFamily: ft, fontSize: sz(12), color: C.slate, margin: "0 0 4px" }}>{d.why}</p><p style={{ fontFamily: ft, fontSize: sz(10), color: C.accent, margin: 0, fontWeight: 600 }}>🎯 {d.match}</p></div>{d.pros.map((p, i) => <ProCard key={i} pro={p} />)}<p style={{ fontFamily: ft, fontSize: sz(10), color: C.muted, textAlign: "center" }}>Professionals pay a listing fee. Free for you.</p></div>; }

/* ═══ WELCOME ═══ */
function Welcome({ onStart }) {
  const { s, lt, hc } = useAcc();
  return <div style={{ textAlign: "center", padding: "8px 0 0" }}>
    <div style={{ width: 80, height: 80, borderRadius: 24, margin: "0 auto 18px", background: `linear-gradient(135deg, ${C.accent}, ${C.accentDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, boxShadow: "0 10px 32px rgba(232,133,61,0.25)" }}>📑</div>
    <h1 style={{ fontFamily: fd, fontSize: sz(40), fontWeight: 800, color: C.navy, margin: "0 0 4px" }}>Small Print</h1>
    <p style={{ fontFamily: ft, fontSize: sz(15), color: C.accent, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", margin: `0 0 ${16*s}px` }}>Read Before You Sign</p>
    <p style={{ fontFamily: ft, fontSize: sz(17), color: hc ? C.navy : C.slate, maxWidth: 500, margin: "0 auto", lineHeight: 1.75, fontWeight: hc ? 500 : 400 }}>Life is full of paperwork nobody has time to read. <strong>Upload any document</strong> — even snap a photo — and we'll tell you what it actually says, what it'll cost, and what to do about it.</p>
    <p style={{ fontFamily: ft, fontSize: sz(14), color: C.muted, margin: `${10*s}px auto ${28*s}px` }}>100% free · No sign-up · No jargon · Ever</p>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, maxWidth: 520, margin: "0 auto" }}>
      {[{ icon: "📄", t: "Review a Document", d: "Bills, leases, insurance, T&Cs" }, { icon: "⚖️", t: "Finalize a Contract", d: "Get it review-ready + find a pro" }].map((x, i) => (
        <div key={i} onClick={() => onStart(i === 1, false, false)} style={{ background: C.cardBg, borderRadius: 20, padding: `${lt ? 30 : 24}px ${lt ? 20 : 16}px`, border: `2px solid ${C.border}`, cursor: "pointer", transition: "all 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = "none"; }}>
          <div style={{ fontSize: lt ? 40 : 32, marginBottom: 8 }}>{x.icon}</div>
          <h3 style={{ fontFamily: fd, fontSize: sz(16), fontWeight: 700, color: C.navy, margin: "0 0 3px" }}>{x.t}</h3>
          <p style={{ fontFamily: ft, fontSize: sz(11), color: C.muted, margin: `0 0 ${10*s}px` }}>{x.d}</p>
          <span style={{ fontFamily: ft, fontSize: sz(13), fontWeight: 600, color: C.accent }}>Start Free →</span>
        </div>
      ))}
    </div>
    <div onClick={() => onStart(false, true)} style={{ maxWidth: 520, margin: "14px auto 0", background: C.purpleBg, borderRadius: 16, padding: `${lt ? 20 : 16}px 20px`, border: `2px solid ${C.purple}30`, cursor: "pointer" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = C.purple; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${C.purple}30`; }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center" }}>
        <span style={{ fontSize: 24 }}>⚖️</span>
        <div style={{ textAlign: "left" }}><h3 style={{ fontFamily: fd, fontSize: sz(15), fontWeight: 700, color: C.purple, margin: 0 }}>Compare Two Documents</h3><p style={{ fontFamily: ft, fontSize: sz(11), color: C.slate, margin: 0 }}>Two offers? We'll tell you which is better.</p></div>
      </div>
    </div>
    {/* STUDENT MODE */}
    <div onClick={() => onStart(false, false, true)} style={{ maxWidth: 520, margin: "10px auto 0", background: "#E8F5E9", borderRadius: 16, padding: `${lt ? 20 : 16}px 20px`, border: "2px solid #81C78440", cursor: "pointer" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "#4CAF50"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "#81C78440"; }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center" }}>
        <span style={{ fontSize: 24 }}>🎓</span>
        <div style={{ textAlign: "left" }}><h3 style={{ fontFamily: fd, fontSize: sz(15), fontWeight: 700, color: "#2E7D32", margin: 0 }}>I'm a Student</h3><p style={{ fontFamily: ft, fontSize: sz(11), color: C.slate, margin: 0 }}>First lease? New job? We'll explain everything like you're new to this.</p></div>
        <span style={{ fontFamily: ft, fontSize: sz(10), fontWeight: 700, color: "#fff", background: "#4CAF50", padding: "2px 8px", borderRadius: 8 }}>Easy Mode</span>
      </div>
    </div>
    <div style={{ marginTop: 28, padding: `${12*s}px 16px`, background: C.cardBg, borderRadius: 12, border: `1px solid ${C.border}`, display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
      {["🔒 Private", "📸 Photo", "🎓 Student mode", "💰 Costs", "📅 Deadlines", "♿ Accessible"].map((x, i) => <span key={i} style={{ fontFamily: ft, fontSize: sz(10), color: hc ? C.navy : C.slate, fontWeight: hc ? 600 : 400 }}>{x}</span>)}
    </div>
  </div>;
}

/* ═══ SETUP ═══ */
function Setup({ config, setConfig, onNext, isContract, isCompare }) {
  const { s, lt, hc, stu } = useAcc();
  const countries = [{ v: "us", l: "🇺🇸 United States" }, { v: "uk", l: "🇬🇧 United Kingdom" }];
  const usStates = ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming","DC"];
  const stuTypes = [{ v: "rental", l: "🏠 Student House / Flat" }, { v: "employment", l: "💼 First Job Contract" }, { v: "phone", l: "📱 Phone Contract" }, { v: "membership", l: "🏋️ Gym / Subscription" }, { v: "car_finance", l: "🚗 Car Finance" }, { v: "insurance", l: "🏥 Insurance" }, { v: "bill", l: "💳 Bill / Statement" }, { v: "other", l: "📝 Something Else" }];
  const stdTypes = [{ v: "rental", l: "🏠 Lease" }, ...(isContract ? [] : [{ v: "bill", l: "💳 Bill" }]), { v: "employment", l: "💼 Employment" }, { v: "car_finance", l: "🚗 Car Finance" }, { v: "insurance", l: "🏥 Insurance" }, { v: "mortgage", l: "🏦 Mortgage" }, { v: "phone", l: "📱 Phone/Utility" }, { v: "membership", l: "🏋️ Membership" }, { v: "other", l: "📝 Other" }];
  const types = stu ? stuTypes : stdTypes;
  const set = (k, v) => setConfig(p => ({ ...p, [k]: v }));
  const sel = a => ({ background: a ? C.accentLight : C.cardBg, border: a ? `2px solid ${C.accent}` : `2px solid ${C.border}`, borderRadius: 12, padding: `${lt ? 14 : 10}px ${lt ? 18 : 14}px`, cursor: "pointer", textAlign: "center" });
  return <div>
    {stu && <div style={{ background: "#E8F5E9", borderRadius: 14, padding: `${12*s}px ${16*s}px`, marginBottom: 18, border: "1px solid #A5D6A7", textAlign: "center" }}>
      <span style={{ fontSize: 20 }}>🎓</span>
      <p style={{ fontFamily: fd, fontSize: sz(15), fontWeight: 700, color: "#2E7D32", margin: "4px 0 2px" }}>Student Mode</p>
      <p style={{ fontFamily: ft, fontSize: sz(11), color: "#4E7D4E", margin: 0 }}>We'll explain everything in super simple language, with real-life examples and tips for first-timers.</p>
    </div>}
    <h2 style={{ fontFamily: fd, fontSize: sz(24), fontWeight: 700, color: C.navy, margin: "0 0 6px", textAlign: "center" }}>{isCompare ? "Compare documents" : stu ? "What have you got?" : "Quick setup"}</h2>
    {isCompare && <p style={{ fontFamily: ft, fontSize: sz(13), color: C.muted, textAlign: "center", margin: "0 0 20px" }}>We'll review both and tell you which is better</p>}
    <label style={{ fontFamily: ft, fontSize: sz(13), fontWeight: 700, color: hc ? C.navy : C.slate, display: "block", marginBottom: 8 }}>Where do you live?</label>
    <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>{countries.map(c => <div key={c.v} onClick={() => { set("country", c.v); set("region", ""); }} style={{ ...sel(config.country === c.v), fontFamily: ft, fontSize: sz(14), fontWeight: config.country === c.v ? 600 : 400, color: C.navy, flex: 1 }}>{c.l}</div>)}</div>
    {config.country === "us" && <select value={config.region || ""} onChange={e => set("region", e.target.value)} style={{ width: "100%", padding: `${lt ? 14 : 11}px`, borderRadius: 12, border: `2px solid ${C.border}`, fontFamily: ft, fontSize: sz(14), marginBottom: 20 }}><option value="">Select state...</option>{usStates.map(s => <option key={s} value={s}>{s}</option>)}</select>}
    {config.country === "uk" && <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>{["England","Scotland","Wales","Northern Ireland"].map(r => <div key={r} onClick={() => set("region", r)} style={{ ...sel(config.region === r), fontFamily: ft, fontSize: sz(14), color: C.navy, flex: 1 }}>{r}</div>)}</div>}
    <label style={{ fontFamily: ft, fontSize: sz(13), fontWeight: 700, color: hc ? C.navy : C.slate, display: "block", marginBottom: 8 }}>Document type?</label>
    <div style={{ display: "grid", gridTemplateColumns: lt ? "repeat(2, 1fr)" : "repeat(3, 1fr)", gap: 8, marginBottom: 28 }}>{types.map(t => <div key={t.v} onClick={() => set("type", t.v)} style={{ ...sel(config.type === t.v), fontFamily: ft, fontSize: sz(13), fontWeight: config.type === t.v ? 700 : 500, color: C.navy }}>{t.l}</div>)}</div>
    <div style={{ textAlign: "center" }}><Btn onClick={onNext} disabled={!config.country || !config.type}>Next →</Btn></div>
  </div>;
}

/* ═══ UPLOAD ═══ */
function Upload({ text, setText, text2, setText2, onAnalyze, loading, isCompare }) {
  const { s, lt } = useAcc();
  const ref1 = useRef(null); const ref2 = useRef(null);
  const [pl, setPl] = useState(false); const [pl2, setPl2] = useState(false);
  const [fn, setFn] = useState(""); const [fn2, setFn2] = useState("");
  const handleFile = useCallback(async (fl, setT, setP, setN) => {
    if (!fl) return; setN(fl.name);
    if (fl.type.startsWith("image/")) { setP(true); try { const t = await extractFromImage(fl); setT(t.length < 10 ? "[Could not read image.]" : t); } catch { setT("[Error.]"); } finally { setP(false); } }
    else if (fl.type === "application/pdf" || fl.name.endsWith(".pdf")) { setP(true); try { const t = await extractPdf(fl); setT(t.length < 20 ? "[Could not read PDF.]" : t); } catch { setT("[Error.]"); } finally { setP(false); } }
    else { const r = new FileReader(); r.onload = e => setT(e.target.result); r.readAsText(fl); }
  }, []);
  const area = (tv, stv, rv, pv, fv, spv, sfv, label) => <div style={{ flex: 1 }}>
    {label && <p style={{ fontFamily: ft, fontSize: sz(13), fontWeight: 700, color: C.navy, margin: "0 0 8px", textAlign: "center" }}>{label}</p>}
    <div onClick={() => rv.current?.click()} style={{ border: `2px dashed #C8C2B6`, borderRadius: 16, padding: `${lt ? 36 : 28}px 18px`, textAlign: "center", background: C.cardBg, cursor: "pointer", marginBottom: 10 }}>
      <div style={{ fontSize: lt ? 44 : 36, marginBottom: 6 }}>{pv ? "⏳" : "📄"}</div>
      <p style={{ fontFamily: ft, fontSize: sz(14), fontWeight: 700, color: C.navy, margin: "0 0 3px" }}>{pv ? "Reading..." : "Drop file, click, or 📸 photo"}</p>
      <p style={{ fontFamily: ft, fontSize: sz(12), color: C.muted, margin: 0 }}>PDF, text, or photo of a document</p>
    </div>
    <input type="file" ref={rv} accept=".pdf,.txt,image/*" capture="environment" onChange={e => handleFile(e.target.files[0], stv, spv, sfv)} style={{ display: "none" }} />
    {fv && !pv && <p style={{ textAlign: "center", fontFamily: ft, fontSize: sz(12), color: C.sage, fontWeight: 600 }}>✅ {fv}</p>}
    <textarea value={tv} onChange={e => stv(e.target.value)} placeholder="Or paste text here..." style={{ width: "100%", minHeight: isCompare ? 90 : 130, padding: 14, borderRadius: 12, border: `2px solid ${C.border}`, fontFamily: mono, fontSize: sz(12), lineHeight: 1.7, resize: "vertical", boxSizing: "border-box" }} />
  </div>;
  return <div>
    <h2 style={{ fontFamily: fd, fontSize: sz(24), fontWeight: 700, color: C.navy, margin: "0 0 20px", textAlign: "center" }}>{isCompare ? "Upload both documents" : "Upload your document"}</h2>
    <div style={{ display: isCompare ? "flex" : "block", gap: 16 }}>
      {area(text, setText, ref1, pl, fn, setPl, setFn, isCompare ? "📄 Document A" : null)}
      {isCompare && area(text2, setText2, ref2, pl2, fn2, setPl2, setFn2, "📄 Document B")}
    </div>
    <div style={{ textAlign: "center", marginTop: 14 }}><Btn onClick={onAnalyze} disabled={loading || !text.trim() || text.startsWith("[") || (isCompare && (!text2.trim() || text2.startsWith("[")))}>{isCompare ? "🔄 Compare" : "🔍 Review My Document"}</Btn></div>
  </div>;
}

/* ═══ CHAT ═══ */
function Chat({ docText, analysis, config }) {
  const { s, lt, hc, stu } = useAcc();
  const [msgs, setMsgs] = useState([]); const [input, setInput] = useState(""); const [thinking, setThinking] = useState(false); const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, thinking]);
  const cl = { us: "the US", uk: "the UK" }[config.country] || "their country";
  const stdQs = ["Is this fair?", "Write a firm reply", "Write a polite reply", "Can I cancel?", "What if I do nothing?", "Explain the costs", "Fix the worst clause"];
  const stuQs = ["Is this normal for students?", "Can they actually do this?", "ELI5 the whole thing", "What should I ask before signing?", "Write a reply for me", "What's the worst that can happen?", "Should I show this to my parents?"];
  const qs = stu ? stuQs : stdQs;
  const ask = async q => {
    const question = q || input.trim(); if (!question || thinking) return;
    const n = [...msgs, { role: "user", content: question }]; setMsgs(n); setInput(""); setThinking(true);
    try {
      const r = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: API_MODEL, max_tokens: 1000, system: `You are Small Print's assistant. ${stu ? "The user is a STUDENT who has probably never dealt with legal documents before. Use very simple language (5th grade reading level), real-life examples, and be encouraging. Use emoji. If they ask about showing to parents, be supportive. " : ""}Plain English, ${stu ? "5th" : "6th-8th"} grade. If asked for a reply, give exact copy-ready text. If asked to fix a clause, provide revised legal text. User in ${cl}${config.region ? ", " + config.region : ""}.\nAnalysis: ${JSON.stringify(analysis)}\nDoc: ${docText.slice(0, 4000)}`, messages: n.map(m => ({ role: m.role, content: m.content })) }) });
      const d = await r.json(); setMsgs(p => [...p, { role: "assistant", content: d.content?.map(b => b.type === "text" ? b.text : "").join("") }]);
    } catch { setMsgs(p => [...p, { role: "assistant", content: "Sorry, try again." }]); } finally { setThinking(false); }
  };
  return <Card style={{ marginTop: 20, padding: 0, overflow: "hidden" }}>
    <div style={{ background: C.navy, padding: `${10*s}px ${16*s}px`, display: "flex", alignItems: "center", gap: 6 }}><span style={{ fontSize: sz(14) }}>💬</span><h3 style={{ fontFamily: fd, fontSize: sz(14), fontWeight: 700, color: "#fff", margin: 0 }}>Questions? Ask away</h3></div>
    <div style={{ maxHeight: 320, overflowY: "auto", padding: `${10*s}px ${14*s}px` }}>
      {msgs.length === 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: lt ? 6 : 4, justifyContent: "center", padding: "4px 0" }}>{qs.map((q, i) => <button key={i} onClick={() => ask(q)} style={{ background: C.accentLight, border: "1px solid #F5D5B8", borderRadius: 16, padding: `${lt ? 8 : 5}px ${lt ? 14 : 10}px`, fontFamily: ft, fontSize: sz(11), color: C.navy, cursor: "pointer", fontWeight: 500 }}>{q}</button>)}</div>}
      {msgs.map((m, i) => <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 6 }}><div style={{ maxWidth: "80%", padding: `${9*s}px ${12*s}px`, borderRadius: 12, background: m.role === "user" ? C.navy : "#F4F2ED", color: m.role === "user" ? "#fff" : C.navy, fontFamily: ft, fontSize: sz(13), lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{m.content}{m.role === "assistant" && <SpeakBtn text={m.content} />}</div></div>)}
      {thinking && <p style={{ fontFamily: ft, fontSize: sz(12), color: C.muted }}>Thinking...</p>}
      <div ref={end} />
    </div>
    <div style={{ borderTop: `1px solid ${C.border}`, padding: `${7*s}px ${10*s}px`, display: "flex", gap: 5 }}>
      <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); ask(); }}} placeholder="Type question..." style={{ flex: 1, padding: `${lt ? 12 : 8}px ${10*s}px`, borderRadius: 10, border: `2px solid ${C.border}`, fontFamily: ft, fontSize: sz(13), outline: "none" }} />
      <Btn small variant="dark" onClick={() => ask()} disabled={!input.trim() || thinking}>Send</Btn>
    </div>
  </Card>;
}

/* ═══ SHARE & VOICE ═══ */
function ShareButton({ analysis }) { const [cp, setCp] = useState(false); const share = () => { const t = `📑 Small Print: Score ${analysis.riskScore||"N/A"}/100\n${analysis.summary}\nIssues: ${(analysis.clauses||[]).filter(c=>c.risk==="high").map(c=>c.title).join(", ")||"None"}`; if (navigator.share) navigator.share({ title: "Small Print", text: t }).catch(()=>{}); else navigator.clipboard.writeText(t).then(()=>{ setCp(true); setTimeout(()=>setCp(false),2000); }); }; return <Btn small variant="ghost" onClick={share} style={{ borderRadius: 10 }}>{cp ? "✓ Copied!" : "📤 Share"}</Btn>; }
function ReadAloud({ analysis }) { const [on, setOn] = useState(false); const speak = () => { if (on) { window.speechSynthesis.cancel(); setOn(false); return; } const hi = (analysis.clauses||[]).filter(c=>c.risk==="high"); const t = `Here's what we found. ${analysis.summary}. ${hi.length ? `There ${hi.length===1?"is 1 issue":"are "+hi.length+" issues"} needing attention. ${hi.map(c=>c.title+". "+c.explanation).join(". ")}` : "No major issues."}${analysis.moneyBreakdown?.summary ? " About costs: "+analysis.moneyBreakdown.summary : ""}${analysis.doNothingConsequence ? " If you do nothing: "+analysis.doNothingConsequence : ""}`; const u = new SpeechSynthesisUtterance(t); u.rate = 0.82; u.onend = () => setOn(false); setOn(true); window.speechSynthesis.speak(u); }; return <Btn small variant="ghost" onClick={speak} style={{ borderRadius: 10 }}>{on ? "⏹ Stop" : "🔊 Read Aloud"}</Btn>; }

/* ═══ HISTORY ═══ */
function History({ history, onLoad, onClose }) { const { s } = useAcc(); if (!history.length) return <Card style={{ textAlign: "center", padding: 40 }}><p style={{ fontFamily: ft, fontSize: sz(14), color: C.muted }}>No documents yet.</p><Btn small variant="ghost" onClick={onClose}>← Back</Btn></Card>; return <div><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}><h2 style={{ fontFamily: fd, fontSize: sz(22), fontWeight: 700, color: C.navy, margin: 0 }}>📋 Your Documents</h2><Btn small variant="ghost" onClick={onClose}>← Back</Btn></div>{history.map((h, i) => <Card key={i} style={{ marginBottom: 10, padding: `${14*s}px ${18*s}px`, cursor: "pointer" }} onClick={() => onLoad(h)}><div style={{ fontFamily: fd, fontSize: sz(14), fontWeight: 700, color: C.navy }}>{h.type || "Document"} — {h.date} — Score: {h.riskScore || "?"}/100</div><div style={{ fontFamily: ft, fontSize: sz(12), color: C.muted, marginTop: 2 }}>{h.summary?.slice(0, 100)}...</div></Card>)}</div>; }

/* ═══ COMPARE RESULTS ═══ */
function CompareResults({ analysisA, analysisB, config, onReset }) {
  const { s } = useAcc(); const sA = analysisA?.riskScore || 50; const sB = analysisB?.riskScore || 50;
  const winner = sA > sB ? "A" : sB > sA ? "B" : "tie";
  return <div>
    <Section delay={0}><div style={{ textAlign: "center", marginBottom: 20, padding: `${20*s}px`, background: winner === "tie" ? C.amberBg : C.sageBg, borderRadius: 18, border: `2px solid ${winner === "tie" ? "#F0D080" : "#A0D4B4"}` }}>
      <h2 style={{ fontFamily: fd, fontSize: sz(22), fontWeight: 800, color: C.navy, margin: "0 0 4px" }}>{winner === "tie" ? "⚖️ Very Close" : winner === "A" ? "📄 Document A Wins" : "📄 Document B Wins"}</h2>
      <p style={{ fontFamily: ft, fontSize: sz(14), color: C.slate, margin: 0 }}>Scores: {sA} vs {sB}</p>
    </div></Section>
    <Section delay={100}><div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
      {[{ l: "Document A", a: analysisA, sc: sA }, { l: "Document B", a: analysisB, sc: sB }].map((x, i) => <Card key={i} style={{ flex: 1, textAlign: "center", borderTop: `4px solid ${x.sc >= (i === 0 ? sB : sA) ? C.sage : C.coral}` }}><h3 style={{ fontFamily: fd, fontSize: sz(16), fontWeight: 700, color: C.navy, margin: "0 0 8px" }}>{x.l}</h3><RiskScore score={x.sc} /><p style={{ fontFamily: ft, fontSize: sz(12), color: C.slate, lineHeight: 1.6, margin: "8px 0 0" }}>{x.a?.summary}</p></Card>)}
    </div></Section>
    {analysisA?.comparison && <Section delay={200}><Card style={{ marginBottom: 20, borderLeft: `5px solid ${C.purple}` }}><h3 style={{ fontFamily: fd, fontSize: sz(18), fontWeight: 700, color: C.navy, margin: "0 0 8px" }}>🔍 Key Differences</h3><p style={{ fontFamily: ft, fontSize: sz(14), lineHeight: 1.8, color: C.slate, whiteSpace: "pre-wrap" }}>{analysisA.comparison}</p><SpeakBtn text={analysisA.comparison} label="Read comparison" /></Card></Section>}
    {analysisA?.recommendation && <Section delay={300}><Card style={{ marginBottom: 20, background: C.sageBg, border: "1px solid #B0D9C2" }}><h3 style={{ fontFamily: fd, fontSize: sz(17), fontWeight: 700, color: "#1A5C3A", margin: "0 0 6px" }}>✅ Recommendation</h3><p style={{ fontFamily: ft, fontSize: sz(14), lineHeight: 1.7, color: "#2E4A3A", margin: 0 }}>{analysisA.recommendation}</p><SpeakBtn text={analysisA.recommendation} label="Read recommendation" /></Card></Section>}
    <Section delay={400}><Marketplace config={config} /></Section>
    <div style={{ textAlign: "center", marginTop: 20 }}><Btn onClick={onReset} variant="secondary">← Start Over</Btn></div>
  </div>;
}

/* ═══ RESULTS ═══ */
function Results({ analysis, config, docText, onReset, autoRead }) {
  const { s, hc, lt, stu } = useAcc(); const [ci, setCi] = useState(null); const [filter, setFilter] = useState("all");
  const cp = (t, i) => { navigator.clipboard.writeText(t).then(() => { setCi(i); setTimeout(() => setCi(null), 2000); }); };
  useEffect(() => { if (autoRead && analysis) { const hi = (analysis.clauses||[]).filter(c=>c.risk==="high"); const t = `Document score: ${analysis.riskScore||"unknown"} out of 100. ${analysis.summary}. ${hi.length ? hi.length+" issues need attention. "+hi.map(c=>c.title+". "+c.explanation).join(". ") : "No major issues found."}${analysis.doNothingConsequence ? " If you do nothing: "+analysis.doNothingConsequence : ""}`; const u = new SpeechSynthesisUtterance(t); u.rate = 0.82; window.speechSynthesis.speak(u); } }, [analysis, autoRead]);
  if (!analysis) return null;
  const rc = { high: C.coral, medium: C.amber, low: C.sage };
  const filtered = filter === "all" ? (analysis.clauses || []) : (analysis.clauses || []).filter(c => c.risk === filter);
  const dl = () => { const t = generateReport(analysis, config); const b = new Blob([t], { type: "text/plain" }); const u = URL.createObjectURL(b); const a = document.createElement("a"); a.href = u; a.download = "SmallPrint-Report.txt"; a.click(); URL.revokeObjectURL(u); };
  return <div>
    {stu && <div style={{ background: "#E8F5E9", borderRadius: 14, padding: `${10*s}px ${16*s}px`, marginBottom: 14, border: "1px solid #A5D6A7", display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
      <span style={{ fontSize: 18 }}>🎓</span>
      <span style={{ fontFamily: ft, fontSize: sz(13), fontWeight: 600, color: "#2E7D32" }}>Student Mode — extra simple explanations, real-life examples & first-timer tips</span>
    </div>}
    <div style={{ display: "flex", justifyContent: "flex-end", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
      <Btn small variant="outline" onClick={dl} style={{ borderRadius: 10 }}>📥 Report</Btn>
      <ShareButton analysis={analysis} /><ReadAloud analysis={analysis} />
    </div>
    <Section delay={0}>{analysis.riskScore != null && <RiskScore score={analysis.riskScore} />}</Section>
    <Section delay={100}>{analysis.executionReady && <div style={{ background: analysis.overallRisk === "low" ? C.sageBg : analysis.overallRisk === "high" ? C.coralBg : C.amberBg, border: `2px solid ${analysis.overallRisk === "low" ? "#A0D4B4" : analysis.overallRisk === "high" ? "#F0B0A8" : "#F0D080"}`, borderRadius: 16, padding: `${14*s}px ${20*s}px`, marginBottom: 16, textAlign: "center" }}>
      <p style={{ fontFamily: fd, fontSize: sz(15), fontWeight: 700, color: C.navy, margin: "0 0 3px" }}>{analysis.overallRisk === "low" ? "👍 Looking good" : analysis.overallRisk === "high" ? "✋ Hold off" : "⚡ Almost ready"}</p>
      <p style={{ fontFamily: ft, fontSize: sz(13), color: hc ? C.navy : C.slate, margin: 0 }}>{analysis.executionReady}</p>
    </div>}</Section>
    <Section delay={150}><RiskDashboard analysis={analysis} /></Section>
    <Section delay={200}><Card style={{ borderLeft: `5px solid ${rc[analysis.overallRisk] || C.sage}`, marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}><h3 style={{ fontFamily: fd, fontSize: sz(18), margin: 0, color: C.navy }}>Summary</h3><RiskTag level={analysis.overallRisk} /><SpeakBtn text={analysis.summary} /></div>
      <p style={{ fontFamily: ft, fontSize: sz(14), lineHeight: 1.8, color: hc ? C.navy : C.slate, fontWeight: hc ? 500 : 400, margin: 0 }}>{analysis.summary}</p>
    </Card></Section>
    <Section delay={250}><MoneyBreakdown money={analysis.moneyBreakdown} /></Section>
    <Section delay={300}><KeyDates dates={analysis.keyDates} /></Section>
    <Section delay={350}>{analysis.doNothingConsequence && <Card style={{ background: "#FFF5F5", border: "1px solid #F0C0B8", marginBottom: 16, padding: `${18*s}px` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}><h4 style={{ fontFamily: fd, fontSize: sz(15), fontWeight: 700, color: C.coral, margin: 0 }}>⏰ What if you do nothing?</h4><SpeakBtn text={analysis.doNothingConsequence} /></div>
      <p style={{ fontFamily: ft, fontSize: sz(13), lineHeight: 1.7, color: hc ? C.navy : C.slate, margin: 0 }}>{analysis.doNothingConsequence}</p>
    </Card>}</Section>
    <Section delay={400}>{(analysis.clauses?.length || 0) > 3 && <div style={{ display: "flex", gap: 5, marginBottom: 10, flexWrap: "wrap" }}>
      <span style={{ fontFamily: ft, fontSize: sz(11), color: C.muted }}>Show:</span>
      {[{ v: "all", l: "All" }, { v: "high", l: "⚠️ High" }, { v: "medium", l: "🔍 Med" }, { v: "low", l: "✅ Low" }].map(x => <button key={x.v} onClick={() => setFilter(x.v)} style={{ background: filter === x.v ? C.navy : C.cream, color: filter === x.v ? "#fff" : C.slate, border: "none", borderRadius: 14, padding: `${lt ? 6 : 4}px ${lt ? 14 : 10}px`, fontFamily: ft, fontSize: sz(10), fontWeight: 600, cursor: "pointer" }}>{x.l}</button>)}
    </div>}</Section>
    {filtered.length > 0 && <div style={{ marginBottom: 20 }}>
      <h3 style={{ fontFamily: fd, fontSize: sz(18), color: C.navy, margin: "0 0 10px" }}>🔎 Findings</h3>
      {filtered.map((cl, i) => <Section key={i} delay={450 + i * 40}><Card style={{ marginBottom: 8, borderLeft: `4px solid ${rc[cl.risk] || C.skyBlue}`, padding: `${16*s}px ${20*s}px` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 5, flexWrap: "wrap" }}>
          <span style={{ fontFamily: ft, fontWeight: 700, fontSize: sz(13), color: C.navy }}>{cl.title}</span>
          <RiskTag level={cl.risk} />{cl.confidence != null && <ConfBadge score={cl.confidence} />}<FairBadge normal={cl.isNormal} /><SpeakBtn text={`${cl.title}. ${cl.explanation}. ${cl.concern || ""}`} />
        </div>
        {cl.excerpt && <div style={{ background: C.cream, borderRadius: 8, padding: `${7*s}px 10px`, marginBottom: 8, fontFamily: mono, fontSize: sz(11), color: "#777", borderLeft: "3px solid #DDD", lineHeight: 1.5 }}>"{cl.excerpt}"</div>}
        <p style={{ fontFamily: ft, fontSize: sz(13), lineHeight: 1.6, color: hc ? C.navy : C.slate, margin: "0 0 4px" }}><strong>Means:</strong> {cl.explanation}</p>
        {cl.concern && <p style={{ fontFamily: ft, fontSize: sz(13), lineHeight: 1.6, color: hc ? C.navy : C.slate, margin: "0 0 4px" }}><strong style={{ color: C.coral }}>Matters:</strong> {cl.concern}</p>}
        {cl.suggestion && <p style={{ fontFamily: ft, fontSize: sz(13), lineHeight: 1.6, color: hc ? C.navy : C.slate, margin: "0 0 4px" }}><strong style={{ color: C.sage }}>Do:</strong> {cl.suggestion}</p>}
        {cl.fixedClause && <div style={{ marginTop: 8, background: C.sageBg, borderRadius: 10, padding: `${10*s}px 14px`, border: "1px solid #B0D9C2" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}><span style={{ fontFamily: ft, fontSize: sz(12), fontWeight: 700, color: C.sage }}>✏️ Suggested Fix</span><button onClick={() => cp(cl.fixedClause, `fix${i}`)} style={{ background: ci === `fix${i}` ? C.sage : "transparent", color: ci === `fix${i}` ? "#fff" : C.sage, border: `1px solid ${C.sage}`, borderRadius: 6, padding: "3px 10px", fontFamily: ft, fontSize: sz(10), fontWeight: 600, cursor: "pointer" }}>{ci === `fix${i}` ? "✓ Copied!" : "📋 Copy"}</button></div>
          <p style={{ fontFamily: mono, fontSize: sz(11), lineHeight: 1.6, color: "#2E4A3A", margin: 0 }}>{cl.fixedClause}</p>
        </div>}
        {stu && <StudentTipCard tip={cl.studentTip} example={cl.realLifeExample} />}
      </Card></Section>)}
    </div>}
    {stu && analysis.jargonBuster?.length > 0 && <Section delay={680}><JargonBuster terms={analysis.jargonBuster} /></Section>}
    {analysis.missingProtections?.length > 0 && <Section delay={700}><Card style={{ background: C.amberBg, border: "1px solid #FFE4A0", marginBottom: 16, padding: `${18*s}px` }}><h3 style={{ fontFamily: fd, fontSize: sz(15), margin: "0 0 6px", color: "#8B6914" }}>🟡 Missing</h3>{analysis.missingProtections.map((p, i) => <div key={i} style={{ fontFamily: ft, fontSize: sz(12), color: "#6B5A0A", marginBottom: 3 }}>• {p}</div>)}</Card></Section>}
    {analysis.localNotes && <Section delay={750}><Card style={{ background: C.skyBg, border: "1px solid #B8D4F0", marginBottom: 16, padding: `${18*s}px` }}><h3 style={{ fontFamily: fd, fontSize: sz(15), margin: "0 0 4px", color: "#1565C0" }}>📍 Local rules</h3><p style={{ fontFamily: ft, fontSize: sz(13), lineHeight: 1.6, color: "#1A3A6B", margin: 0 }}>{analysis.localNotes}</p><SpeakBtn text={analysis.localNotes} /></Card></Section>}
    {analysis.suggestedReplies?.length > 0 && <Section delay={800}><div style={{ marginBottom: 20 }}><h3 style={{ fontFamily: fd, fontSize: sz(18), color: C.navy, margin: "0 0 10px" }}>✉️ Replies</h3>{analysis.suggestedReplies.map((r, i) => <Card key={i} style={{ marginBottom: 8, border: `2px solid ${C.accentLight}`, padding: `${14*s}px ${18*s}px` }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5, flexWrap: "wrap", gap: 5 }}><span style={{ fontFamily: ft, fontWeight: 700, fontSize: sz(12), color: C.accent }}>{r.purpose}</span>{r.tone && <span style={{ fontFamily: ft, fontSize: sz(10), color: C.muted, background: C.cream, padding: "1px 6px", borderRadius: 6 }}>{r.tone}</span>}<button onClick={() => cp(r.message, `r${i}`)} style={{ background: ci === `r${i}` ? C.accent : C.accentLight, color: ci === `r${i}` ? "#fff" : C.accent, border: "none", borderRadius: 7, padding: `${5*s}px ${12*s}px`, fontFamily: ft, fontSize: sz(10), fontWeight: 600, cursor: "pointer" }}>{ci === `r${i}` ? "✓ Copied!" : "📋 Copy"}</button></div><div style={{ background: C.cream, borderRadius: 10, padding: `${10*s}px ${12*s}px`, fontFamily: ft, fontSize: sz(13), lineHeight: 1.7, color: C.slate, whiteSpace: "pre-wrap" }}>{r.message}</div><SpeakBtn text={r.message} label="Read reply" /></Card>)}</div></Section>}
    {analysis.nextSteps?.length > 0 && <Section delay={850}><Card style={{ background: C.sageBg, border: "1px solid #B0D9C2", marginBottom: 16, padding: `${18*s}px` }}><h3 style={{ fontFamily: fd, fontSize: sz(15), margin: "0 0 8px", color: "#1A5C3A" }}>✅ Next steps</h3>{analysis.nextSteps.map((st, i) => <div key={i} style={{ display: "flex", gap: 6, marginBottom: 4 }}><span style={{ background: C.sage, color: "#fff", width: 16*s, height: 16*s, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: sz(9), fontWeight: 700, flexShrink: 0, marginTop: 2 }}>{i+1}</span><span style={{ fontFamily: ft, fontSize: sz(13), lineHeight: 1.5, color: "#2E4A3A" }}>{st}</span></div>)}</Card></Section>}
    <Section delay={900}><Marketplace config={config} /></Section>
    <Section delay={950}><Chat docText={docText} analysis={analysis} config={config} /></Section>
    <div style={{ background: C.amberBg, borderRadius: 12, padding: `${14*s}px`, border: "1px solid #FFE69C", textAlign: "center", fontFamily: ft, fontSize: sz(10), color: "#7A6520", lineHeight: 1.6, marginTop: 20, marginBottom: 20 }}><strong>Remember:</strong> Small Print helps you understand paperwork — not legal/financial advice.</div>
    <div style={{ textAlign: "center" }}><Btn onClick={onReset} variant="secondary">← New Document</Btn></div>
  </div>;
}

/* ═══ LOADING ═══ */
function Loading({ isCompare }) {
  const { s } = useAcc(); const [t, setT] = useState(0);
  const tips = isCompare ? ["Reading Document A...", "Reading Document B...", "Comparing...", "Scoring both...", "Nearly done..."] : ["Reading...", "Checking sections...", "Confidence scores...", "Local rules...", "Hidden fees...", "Deadlines...", "Costs...", "Writing replies...", "Drafting fixes...", "Nearly done..."];
  useEffect(() => { const i = setInterval(() => setT(p => (p + 1) % tips.length), 2500); return () => clearInterval(i); }, []);
  return <div style={{ textAlign: "center", padding: "56px 20px" }}>
    <div style={{ width: 52, height: 52, border: `4px solid ${C.border}`, borderTopColor: C.accent, borderRadius: "50%", margin: "0 auto 20px", animation: "sp .9s linear infinite" }} />
    <style>{`@keyframes sp{to{transform:rotate(360deg)}}`}</style>
    <p style={{ fontFamily: ft, fontSize: sz(16), color: C.navy, fontWeight: 600, margin: "0 0 6px" }}>{tips[t]}</p>
    <p style={{ fontFamily: ft, fontSize: sz(12), color: C.muted, margin: 0 }}>Usually 20-30 seconds</p>
  </div>;
}

/* ═══ MAIN APP ═══ */
export default function App() {
  const [step, setStep] = useState(0); const [isContract, setIsContract] = useState(false); const [isCompare, setIsCompare] = useState(false);
  const [studentMode, setStudentMode] = useState(false);
  const [config, setConfig] = useState({ country: "", region: "", type: "" });
  const [docText, setDocText] = useState(""); const [docText2, setDocText2] = useState("");
  const [analysis, setAnalysis] = useState(null); const [analysisB, setAnalysisB] = useState(null);
  const [loading, setLoading] = useState(false); const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  /* Accessibility state */
  const [accScale, setAccScale] = useState(1);
  const [accHC, setAccHC] = useState(false);
  const [accAutoRead, setAccAutoRead] = useState(false);
  const [accLargeTouch, setAccLargeTouch] = useState(false);
  const [accSlowAnim, setAccSlowAnim] = useState(false);

  const accValue = { s: accScale, hc: accHC, lt: accLargeTouch, sa: accSlowAnim, stu: studentMode, speak: (t) => { const u = new SpeechSynthesisUtterance(t); u.rate = 0.82; window.speechSynthesis.speak(u); } };

  const cl = { us: "the United States", uk: "the United Kingdom" }[config.country] || "your country";
  const rl = config.region ? `, specifically ${config.region}` : "";
  const tl = { rental: "rental/lease", bill: "bill/statement", employment: "employment document", car_finance: "car finance", insurance: "insurance policy", mortgage: "mortgage/loan", phone: "phone/utility contract", membership: "membership/subscription", other: "document" }[config.type] || "document";

  const stuExtra = studentMode ? `
STUDENT MODE IS ON. The user is a student (likely 16-25) who has probably NEVER read a legal document before.
CRITICAL RULES FOR STUDENT MODE:
- Write at a 5th-6th grade reading level (even simpler than normal)
- Use analogies students understand: "Think of this like agreeing to your phone's terms — except this one costs real money"
- For EVERY clause, add a "realLifeExample" field showing a concrete scenario: "If your boiler breaks in January, YOU have to pay for it, not your landlord"
- Add a "studentTip" field to each clause: practical first-timer advice like "ALWAYS photograph every room before moving in" or "Never sign same-day — take it home"
- Use emoji liberally in explanations to make it feel less intimidating
- In suggestedReplies, write them the way a confident student would actually talk — not too formal, but firm
- Add a "jargonBuster" array to the response: [{"term":"deposit","meaning":"Money you pay upfront that you should get back when you leave"},{"term":"notice period","meaning":"How many days/weeks warning you have to give before leaving"}]
- The "nextSteps" should include "Show this to a parent/guardian or trusted adult before signing" as the first step
- In moneyBreakdown, include a "studentBudgetNote" field: relate costs to student budgets ("That's about 3 weeks of a part-time job at minimum wage")` : "";

  const sysPrompt = `You are Small Print — reads paperwork for busy people. Users in ${cl}${rl}. NOT professionals.
KIND SMART FRIEND. ${studentMode ? "5th-6th" : "6th-8th"} grade reading. ZERO jargon. Real consequences.${stuExtra}
RISK_SCORE (0-100): 80+ good, 50-79 fair, <50 risky.
CONFIDENCE (0.0-1.0). IS_NORMAL (bool). FIXED_CLAUSE for high/medium risk.
MONEY: ALL costs. KEY DATES: ALL dates/deadlines with isoDate in YYYY-MM-DD format where possible. REPLIES: vary tones.
JSON only:
{"summary":"2-3 sentences","overallRisk":"high|medium|low","riskScore":75,"executionReady":"verdict","doNothingConsequence":"consequences","moneyBreakdown":{"totalCost":"or null","monthlyPayment":"or null","deposit":"or null","hiddenFees":["fees"],"summary":"plain English"${studentMode ? ',"studentBudgetNote":"relatable cost comparison"' : ""}},"keyDates":[{"date":"text","isoDate":"YYYY-MM-DD or null","description":"what","consequence":"if missed","urgent":true}],"clauses":[{"title":"name","risk":"high|medium|low|info","confidence":0.85,"isNormal":true,"excerpt":"quote","explanation":"meaning","concern":"problem","suggestion":"action","fixedClause":"revised text or null"${studentMode ? ',"realLifeExample":"concrete scenario","studentTip":"first-timer advice"' : ""}}],"missingProtections":["items"],"localNotes":"rules","suggestedReplies":[{"purpose":"what","tone":"polite|firm|formal","message":"text"}],"nextSteps":["steps"]${studentMode ? ',"jargonBuster":[{"term":"word","meaning":"simple definition"}]' : ""}}`;

  const cmpPrompt = `You are Small Print. Compare two documents for someone in ${cl}${rl}. Score each 0-100.
JSON only:
{"docA":{"summary":"...","overallRisk":"...","riskScore":75,"clauses":[],"moneyBreakdown":{},"keyDates":[]},"docB":{"summary":"...","overallRisk":"...","riskScore":68,"clauses":[],"moneyBreakdown":{},"keyDates":[]},"comparison":"plain English differences","recommendation":"which is better and why"}`;

  const analyze = async () => {
    if (!docText.trim()) return; setLoading(true); setError(null); setAnalysis(null); setAnalysisB(null); setStep(3);
    try {
      if (isCompare && docText2.trim()) {
        const r = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: API_MODEL, max_tokens: 4096, system: cmpPrompt, messages: [{ role: "user", content: `Compare these ${tl}:\n\nDOC A:\n${docText.slice(0, 7000)}\n\nDOC B:\n${docText2.slice(0, 7000)}` }] }) });
        const d = await r.json(); const p = JSON.parse(d.content?.map(b => b.type === "text" ? b.text : "").join("")?.replace(/```json|```/g, "").trim());
        setAnalysis({ ...p.docA, comparison: p.comparison, recommendation: p.recommendation }); setAnalysisB(p.docB);
      } else {
        const r = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: API_MODEL, max_tokens: 4096, system: sysPrompt, messages: [{ role: "user", content: `Review this ${tl} for someone in ${cl}${rl}.\n\nTEXT:\n${docText.slice(0, 15000)}` }] }) });
        const d = await r.json(); const p = JSON.parse(d.content?.map(b => b.type === "text" ? b.text : "").join("")?.replace(/```json|```/g, "").trim());
        setAnalysis(p); setHistory(h => [{ ...p, type: tl, date: new Date().toLocaleDateString() }, ...h].slice(0, 20));
      }
    } catch (e) { console.error(e); setError("Something went wrong. Try again."); setStep(2); } finally { setLoading(false); }
  };
  const reset = () => { setStep(0); setIsContract(false); setIsCompare(false); setStudentMode(false); setConfig({ country: "", region: "", type: "" }); setDocText(""); setDocText2(""); setAnalysis(null); setAnalysisB(null); setError(null); window.speechSynthesis.cancel(); };

  return <AccCtx.Provider value={accValue}>
    <div style={{ minHeight: "100vh", background: accHC ? "#fff" : C.warmBg, fontFamily: ft }}>
    
    <AccessPanel scale={accScale} setScale={setAccScale} highContrast={accHC} setHighContrast={setAccHC} autoRead={accAutoRead} setAutoRead={setAccAutoRead} largeTouch={accLargeTouch} setLargeTouch={setAccLargeTouch} slowAnimations={accSlowAnim} setSlowAnimations={setAccSlowAnim} />
    <header style={{ background: C.navy, padding: `${10*accScale}px 24px`, position: "sticky", top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={reset}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: `linear-gradient(135deg, ${C.accent}, ${C.accentDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>📑</div>
          <span style={{ fontFamily: fd, fontSize: Math.round(16 * accScale), fontWeight: 800, color: "#fff" }}>Small Print</span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {studentMode && <span style={{ fontFamily: ft, fontSize: Math.round(10 * accScale), color: "#81C784", fontWeight: 600 }}>🎓 Student</span>}
          {history.length > 0 && <button onClick={() => setStep(step === -1 ? 0 : -1)} style={{ background: "transparent", border: "none", fontFamily: ft, fontSize: Math.round(11 * accScale), color: "rgba(255,255,255,0.6)", cursor: "pointer" }}>📋 History ({history.length})</button>}
        </div>
      </div>
    </header>
    <div style={{ background: C.amberBg, borderBottom: "1px solid #FFE4A0", padding: `${5*accScale}px 24px`, textAlign: "center", fontFamily: ft, fontSize: Math.round(10 * accScale), color: "#7A6520" }}>⚠️ Helps you understand paperwork — not legal or financial advice.</div>
    <main style={{ maxWidth: 760, margin: "0 auto", padding: `${28*accScale}px 20px 48px` }}>
      {step > 0 && step < 3 && <Dots current={step - 1} total={2} />}
      {step === -1 && <History history={history} onLoad={(h) => { setAnalysis(h); setStep(3); }} onClose={reset} />}
      {step === 0 && <Welcome onStart={(contract, compare, student) => { setIsContract(!!contract); setIsCompare(!!compare); setStudentMode(!!student); setStep(1); }} />}
      {step === 1 && <Setup config={config} setConfig={setConfig} onNext={() => setStep(2)} isContract={isContract} isCompare={isCompare} />}
      {step === 2 && <Upload text={docText} setText={setDocText} text2={docText2} setText2={setDocText2} onAnalyze={analyze} loading={loading} isCompare={isCompare} />}
      {step === 3 && loading && <Loading isCompare={isCompare} />}
      {step === 3 && !loading && isCompare && analysis && analysisB && <CompareResults analysisA={analysis} analysisB={analysisB} config={config} onReset={reset} />}
      {step === 3 && !loading && !isCompare && analysis && <Results analysis={analysis} config={config} docText={docText} onReset={reset} autoRead={accAutoRead} />}
      {error && <div style={{ marginTop: 20, padding: `${12*accScale}px 16px`, background: C.coralBg, borderRadius: 12, color: C.coral, fontFamily: ft, fontSize: Math.round(13 * accScale), textAlign: "center" }}>{error}</div>}
      {(step === 1 || step === 2) && <div style={{ textAlign: "center", marginTop: 18 }}><Btn variant="ghost" onClick={() => setStep(step - 1)}>← Back</Btn></div>}
    </main>
    <footer style={{ textAlign: "center", padding: `${18*accScale}px 20px ${28*accScale}px`, fontFamily: ft, fontSize: Math.round(11 * accScale), color: C.muted }}>
      <p style={{ margin: "0 0 2px", fontWeight: 600 }}>Small Print — Read Before You Sign</p>
      <p style={{ margin: 0 }}>Not a law firm. Not financial advice. Documents stay in your browser.</p>
    </footer>
  </div></AccCtx.Provider>;
}
