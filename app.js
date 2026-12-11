/* Cedar Rail Trail Preservation Group — site behaviour
   Static site: no backend yet. Sign-ups are stored in this browser only
   (localStorage) as a placeholder until the admin/email back end is connected. */

/* ---------- Real analytics (like the colouring apps) ----------
   Anonymous counts only — no names, no email addresses, no IP addresses.
   Cedar counts live in the SAME Colouring Book Analytics Sheet as the
   colouring apps, on their own tab "cedar" — exactly how Grimoire joined
   that Sheet (book "grimoire"). The doorway both ways is the Colouring
   Book Analytics Apps Script web app, already deployed and authorised
   since 2026-11-05, so no new script and no new authorisation warning:
     - this site POSTs anonymous events to it with book "cedar"
       (it appends one row per event to the "cedar" tab)
     - admin.html GETs the rows back from it and turns them into plain
       English on the private admin dashboard, filtered to book "cedar"
       only, so Raven / Lilith / Grimoire counts never mix in.
   A test_ping for book "cedar" is already in the Sheet, proving the
   write path works. A separate "Cedar Rail Trail Analytics" Sheet was
   created on 2026-12-11 but is NOT used — the new script for it was
   never authorised, and Krystal said to figure it out another way.
   Event types: first_visit, page_view, referral, device, page_time,
   click, signup, test_ping (test counts are always left out of the numbers). */
const CEDAR_ANALYTICS_URL = "https://script.google.com/macros/s/AKfycbw9thcsuocQSPdmNltDsgS87CDlQknpD2mI20m-N80H5dqsoWIOOlJkp4T6Tyxl7fi-/exec"; // Colouring Book Analytics web app — shared, already authorised
const CEDAR_ANALYTICS_BOOK = "cedar";
const CEDAR_PAGE_NAMES = {
  "index.html": "Main", "stories.html": "Stories", "photos.html": "Photos",
  "volunteer.html": "Volunteer", "our-goal.html": "Our Goal",
  "contact.html": "Contact", "admin.html": "Admin"
};
function cedarPageName() {
  const f = location.pathname.split("/").pop() || "index.html";
  return CEDAR_PAGE_NAMES[f] || f;
}
function cedarToday() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function cedarDeviceLabel() {
  const w = window.innerWidth || 0;
  const touch = ("ontouchstart" in window) || navigator.maxTouchPoints > 0;
  if (w <= 820 && touch) return "Phone";
  if (touch) return "Tablet";
  return "Desktop";
}
function cedarReferralLabel() {
  const r = (document.referrer || "").toLowerCase();
  if (!r) return "Direct";
  if (r.indexOf("facebook.com") !== -1 || r.indexOf("fb.com") !== -1) return "Facebook";
  if (r.indexOf("google.") !== -1) return "Google";
  return "Other";
}
/* One POST, no-CORS, so it works from a static site: Apps Script does not
   answer the CORS preflight a JSON POST triggers, so the body is sent as
   text/plain and the response is opaque — the script still runs and
   appends the rows. sendBeacon is used for page_time on leaving a page. */
function cedarSendEvents(events) {
  if (!CEDAR_ANALYTICS_URL || !events.length) return;
  const body = JSON.stringify({ book: CEDAR_ANALYTICS_BOOK, events: events });
  try {
    if (navigator.sendBeacon) { navigator.sendBeacon(CEDAR_ANALYTICS_URL, body); return; }
  } catch (e) { /* fall through to fetch */ }
  try {
    fetch(CEDAR_ANALYTICS_URL, {
      method: "POST", mode: "no-cors", keepalive: true,
      headers: { "Content-Type": "text/plain" }, body: body
    }).catch(function () { /* analytics must never break the site */ });
  } catch (e) { /* ignore */ }
}
function cedarTrack(type, label, value) {
  if (!CEDAR_ANALYTICS_URL) return;
  cedarSendEvents([{ day: cedarToday(), type: type, label: label || "", value: value == null ? 1 : value }]);
}
function cedarTrackPageLoad() {
  const page = cedarPageName();
  if (page === "Admin") return; // admin visits must not count as public visits
  const events = [
    { day: cedarToday(), type: "page_view", label: page, value: 1 },
    { day: cedarToday(), type: "referral", label: cedarReferralLabel(), value: 1 },
    { day: cedarToday(), type: "device", label: cedarDeviceLabel(), value: 1 }
  ];
  try {
    if (!localStorage.getItem("crt-first-visit")) {
      localStorage.setItem("crt-first-visit", cedarToday());
      events.unshift({ day: cedarToday(), type: "first_visit", label: page, value: 1 });
    }
  } catch (e) { /* private mode — first_visit is skipped, the rest still send */ }
  cedarSendEvents(events);
}
let cedarPageStart = Date.now();
let cedarTimeSent = false;
function cedarSendPageTime() {
  if (cedarTimeSent || !CEDAR_ANALYTICS_URL) return;
  if (cedarPageName() === "Admin") return;
  const secs = Math.round((Date.now() - cedarPageStart) / 1000);
  if (secs < 2) return;
  cedarTimeSent = true;
  cedarSendEvents([{ day: cedarToday(), type: "page_time", label: cedarPageName(), value: Math.min(secs, 1800) }]);
}
function cedarClickLabel(el) {
  const t = (el.getAttribute && el.getAttribute("title")) || "";
  if (t) return t;
  const strong = el.querySelector ? el.querySelector("figcaption strong, strong") : null;
  if (strong && strong.textContent.trim()) return strong.textContent.trim().slice(0, 80);
  const txt = (el.textContent || "").replace(/\s+/g, " ").trim();
  return txt ? txt.slice(0, 80) : (el.tagName || "click");
}
function cedarInitClickTracking() {
  if (!CEDAR_ANALYTICS_URL || cedarPageName() === "Admin") return;
  document.addEventListener("click", function (e) {
    const el = e.target.closest ? e.target.closest("a, button, .photo-card, summary, li") : null;
    if (!el) return;
    if (el.closest && el.closest("#admin-login-form, #mass-email-form")) return;
    cedarTrack("click", cedarPageName() + ": " + cedarClickLabel(el), 1);
  });
}

/* ---------- Stories (placeholder content — real stories to be added) ---------- */
const STORIES = [
  {
    title: "Story 1 — Placeholder",
    audio: null,
    duration: "Audio coming soon",
    transcript: "This is a placeholder story. Real audio stories and transcripts from the community will be added here. If you have a story about the Cedar Rail Trail, the Morden mine, or Boat Harbour, please contact the group."
  },
  {
    title: "Story 2 — Placeholder",
    audio: null,
    duration: "Audio coming soon",
    transcript: "This is a placeholder story. Real audio stories and transcripts from the community will be added here."
  },
  {
    title: "Story 3 — Placeholder",
    audio: null,
    duration: "Audio coming soon",
    transcript: "This is a placeholder story. Real audio stories and transcripts from the community will be added here."
  }
];

function initStories() {
  const list = document.getElementById("story-list");
  const title = document.getElementById("story-title");
  const transcript = document.getElementById("story-transcript");
  const time = document.getElementById("audio-time");
  const playBtn = document.getElementById("play-btn");
  if (!list) return;
  STORIES.forEach((s, i) => {
    const li = document.createElement("li");
    li.textContent = s.title;
    if (i === 0) li.classList.add("active");
    li.addEventListener("click", () => {
      list.querySelectorAll("li").forEach(el => el.classList.remove("active"));
      li.classList.add("active");
      title.textContent = s.title;
      transcript.textContent = s.transcript;
      time.textContent = "0:00 / " + s.duration;
      playBtn.textContent = "\u25B6";
    });
    list.appendChild(li);
  });
  title.textContent = STORIES[0].title;
  transcript.textContent = STORIES[0].transcript;
  time.textContent = "0:00 / " + STORIES[0].duration;
  playBtn.addEventListener("click", () => {
    alert("The audio file for this story has not been added yet. The transcript is below.");
  });
}

/* ---------- Photos lightbox ---------- */
function initLightbox() {
  const lb = document.getElementById("lightbox");
  if (!lb) return;
  document.querySelectorAll(".photo-card").forEach(card => {
    card.addEventListener("click", () => {
      document.getElementById("lb-img").src = card.querySelector("img").src;
      document.getElementById("lb-caption").innerHTML = card.querySelector("figcaption").innerHTML;
      lb.classList.add("open");
    });
  });
  lb.querySelector(".close").addEventListener("click", () => lb.classList.remove("open"));
  lb.addEventListener("click", e => { if (e.target === lb) lb.classList.remove("open"); });
}

/* ---------- Volunteer calendar (SAMPLE events, December 2026) ---------- */
/* December 1, 2026 is a Tuesday (verified). Event dates/times/towns below are
   SAMPLES — real event dates will be added by the group. The calendar renders
   the current month by default and Prev/Next change the month; sample events
   only appear in December 2026, other months show their real calendar. */
const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const EVENTS = [];
let calYear, calMonth; // set in initCalendar from today's date

function renderCalendar() {
  const grid = document.getElementById("calendar-grid");
  if (!grid) return;
  const title = document.getElementById("cal-title");
  if (title) title.textContent = MONTH_NAMES[calMonth] + " " + calYear;
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const firstWeekday = new Date(calYear, calMonth, 1).getDay(); // Sun=0
  let html = "<tr><th>Sun</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th></tr>";
  let day = 1;
  for (let week = 0; week < 6 && day <= daysInMonth; week++) {
    html += "<tr>";
    for (let wd = 0; wd < 7; wd++) {
      if (week === 0 && wd < firstWeekday || day > daysInMonth) { html += "<td></td>"; continue; }
      const ev = EVENTS.find(e => e.year === calYear && e.month === calMonth && e.date === day);
      if (ev) {
        html += `<td class="event" data-date="${day}"><span class="daynum">${day}</span><span class="ev"><b>${ev.job}</b><br><span style="white-space:nowrap">${ev.time}</span><br><span style="white-space:nowrap">${ev.town}</span></span></td>`;
      } else {
        html += `<td><span class="daynum">${day}</span></td>`;
      }
      day++;
    }
    html += "</tr>";
  }
  grid.innerHTML = html;
  grid.querySelectorAll("td.event").forEach(td => {
    td.addEventListener("click", () => openEventModal(parseInt(td.dataset.date, 10)));
  });
}

function initCalendar() {
  const grid = document.getElementById("calendar-grid");
  if (!grid) return;
  const now = new Date();
  calYear = now.getFullYear(); calMonth = now.getMonth();
  renderCalendar();
  const prev = document.getElementById("cal-prev");
  const next = document.getElementById("cal-next");
  if (prev) prev.addEventListener("click", () => { calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; } renderCalendar(); });
  if (next) next.addEventListener("click", () => { calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; } renderCalendar(); });
}

let currentEvent = null;
function openEventModal(date) {
  currentEvent = EVENTS.find(e => e.year === calYear && e.month === calMonth && e.date === date);
  if (!currentEvent) return;
  document.getElementById("modal-title").textContent = `${currentEvent.job} — ${MONTH_NAMES[calMonth]} ${date}, ${calYear}`;
  document.getElementById("modal-body").innerHTML =
    `<p><strong>Time:</strong> ${currentEvent.time} &nbsp; <strong>Town:</strong> ${currentEvent.town} &nbsp; <strong>Length:</strong> ${currentEvent.hours}</p>` +
    `<p>${currentEvent.what}</p><p><strong>What to bring:</strong> ${currentEvent.bring}</p>` +
    `<p>The rest of the details (exact location) will be confirmed by the petition lead when you sign up.</p>`;
  document.getElementById("event-modal").classList.add("open");
  document.getElementById("signup-form-wrap").style.display = "none";
  document.getElementById("signup-ok").style.display = "none";
}
function initVolunteer() {
  const modal = document.getElementById("event-modal");
  if (!modal) return;
  modal.querySelectorAll(".close").forEach(b => b.addEventListener("click", () => modal.classList.remove("open")));
  modal.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("open"); });
  document.getElementById("volunteer-btn").addEventListener("click", () => {
    document.getElementById("signup-form-wrap").style.display = "block";
    document.getElementById("volunteer-btn").style.display = "none";
  });
  document.getElementById("signup-form").addEventListener("submit", e => {
    e.preventDefault();
    const data = {
      event: currentEvent ? `${currentEvent.job} — ${MONTH_NAMES[calMonth].slice(0,3)} ${currentEvent.date}, ${calYear} (${currentEvent.town}, ${currentEvent.time})` : "General volunteering",
      name: document.getElementById("su-name").value.trim(),
      email: document.getElementById("su-email").value.trim(),
      phone: document.getElementById("su-phone").value.trim(),
      when: new Date().toISOString()
    };
    const list = JSON.parse(localStorage.getItem("crt-signups") || "[]");
    list.push(data);
    localStorage.setItem("crt-signups", JSON.stringify(list));
    cedarTrack("signup", "Volunteer signup", 1);
    document.getElementById("signup-form-wrap").style.display = "none";
    const ok = document.getElementById("signup-ok");
    ok.style.display = "block";
    ok.textContent = `Thank you, ${data.name} — you are signed up for ${data.event}. The petition lead will contact you at ${data.email}. (Note: email alerts and the admin list are not connected yet — this sign-up is saved in this browser only for now.)`;
    document.getElementById("volunteer-btn").style.display = "inline-block";
  });
  const donateForm = document.getElementById("donate-form");
  if (donateForm) {
    donateForm.addEventListener("submit", e => {
      e.preventDefault();
      const items = [...donateForm.querySelectorAll('input[name="item"]:checked')].map(i => i.value);
      const basis = donateForm.querySelector('input[name="basis"]:checked');
      const data = {
        items, basis: basis ? basis.value : "",
        name: document.getElementById("dn-name").value.trim(),
        email: document.getElementById("dn-email").value.trim(),
        phone: document.getElementById("dn-phone").value.trim(),
        when: new Date().toISOString()
      };
      const list = JSON.parse(localStorage.getItem("crt-donations") || "[]");
      list.push(data);
      localStorage.setItem("crt-donations", JSON.stringify(list));
      cedarTrack("signup", "Donation offer", 1);
      const ok = document.getElementById("donate-ok");
      ok.style.display = "block";
      ok.textContent = `Thank you, ${data.name} — your offer to donate/lend (${items.join(", ") || "no items selected"}) for ${data.basis || "an event"} has been recorded. The group will contact you at ${data.email}. (Note: this is saved in this browser only for now — the admin list is not connected yet.)`;
    });
  }
}

/* ---------- Admin (placeholder — no real login yet) ---------- */
function initAdmin() {
  const form = document.getElementById("admin-login-form");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("admin-login-msg").style.display = "block";
    document.getElementById("admin-login-msg").textContent =
      "Admin login is not connected yet. The dashboard below is a preview with placeholder data — no real volunteer data is shown.";
  });
  // Real analytics are loaded by cedarLoadAnalyticsDashboard() below, from
  // the Google Sheet through the Apps Script web app. Until the web app
  // address is pasted into CEDAR_ANALYTICS_URL, the dashboard says
  // "Not connected yet" — no demo numbers are shown as if they were real.
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set("stat-visits", "—");
  set("stat-signups", JSON.parse(localStorage.getItem("crt-signups") || "[]").length);
  set("stat-donations", JSON.parse(localStorage.getItem("crt-donations") || "[]").length);
  set("stat-subscribers", JSON.parse(localStorage.getItem("crt-subscribers") || "[]").length);
  const rows = document.getElementById("signup-rows");
  if (rows) {
    const list = JSON.parse(localStorage.getItem("crt-signups") || "[]");
    rows.innerHTML = list.length ? list.map(s => `<tr><td>${s.event}</td><td>${s.name}</td><td>${s.email}</td><td>${s.phone}</td></tr>`).join("") : "<tr><td colspan='4'>No sign-ups recorded in this browser yet.</td></tr>";
  }
  const sub = document.getElementById("subscribe-form");
  if (sub) {
    sub.addEventListener("submit", e => {
      e.preventDefault();
      const list = JSON.parse(localStorage.getItem("crt-subscribers") || "[]");
      list.push({ name: document.getElementById("sub-name").value.trim(), email: document.getElementById("sub-email").value.trim(), when: new Date().toISOString() });
      localStorage.setItem("crt-subscribers", JSON.stringify(list));
      cedarTrack("signup", "Email list signup", 1);
      document.getElementById("subscribe-ok").style.display = "block";
      set("stat-subscribers", list.length);
    });
  }
  const mass = document.getElementById("mass-email-form");
  if (mass) {
    mass.addEventListener("submit", e => {
      e.preventDefault();
      document.getElementById("mass-ok").style.display = "block";
      document.getElementById("mass-ok").textContent = "Mass email is not connected yet — this draft is saved in this browser only. The email list and sending will be connected by the admin.";
    });
  }
}

/* ---------- Analytics dashboard (admin page only) ----------
   Reads the real rows from the Sheet through the Apps Script web app,
   the same shape the Colouring Book Analytics dashboard reads:
   GET returns { rows: [{ book, day, type, label, value }] } (an older
   shape, one key per tab with 2D cell rows, is parsed too). Test counts
   (test_ping) are always left out of the numbers, exactly like the
   colouring dashboard. If the web app cannot be reached, the page says
   so — it never shows made-up numbers. */
let cedarAnalyticsRows = null;
let cedarAnalyticsDays = 30;
function cedarParseAnalyticsPayload(data) {
  const rows = [];
  if (!data || typeof data !== "object") return rows;
  const push = (book, dayRaw, type, label, value) => {
    const day = typeof dayRaw === "string" ? dayRaw.slice(0, 10) : "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !type) return;
    rows.push({ book: book || "cedar", day: day, type: String(type), label: String(label || ""), value: value == null || value === "" ? null : Number(value) });
  };
  if (Array.isArray(data.rows)) {
    data.rows.forEach(r => push(r.book, r.day, r.type, r.label, r.value));
    return rows;
  }
  Object.keys(data).forEach(tab => {
    const cells = data[tab];
    if (!Array.isArray(cells)) return;
    cells.forEach(c => { if (Array.isArray(c) && !(c[0] === "day" && c[1] === "type")) push(tab, c[0], c[1], c[2], c[3]); });
  });
  return rows;
}
function cedarLoadAnalyticsViaJsonp(url) {
  return new Promise(resolve => {
    const cb = "cedarAnalyticsCb_" + Date.now();
    const done = rows => { try { delete window[cb]; } catch (e) {} if (script.parentNode) script.parentNode.removeChild(script); resolve(rows); };
    window[cb] = data => done(cedarParseAnalyticsPayload(data));
    const script = document.createElement("script");
    script.src = url + (url.indexOf("?") === -1 ? "?" : "&") + "callback=" + cb;
    script.onerror = () => done(null);
    setTimeout(() => done(null), 20000);
    document.head.appendChild(script);
  });
}
async function cedarLoadAnalyticsDashboard() {
  const statusEl = document.getElementById("analytics-status");
  const setStatus = t => { if (statusEl) statusEl.textContent = t; };
  if (!CEDAR_ANALYTICS_URL) {
    setStatus("Not connected yet — the Apps Script web app address has not been added to app.js yet. No analytics are being collected.");
    cedarRenderAnalytics(null);
    return;
  }
  setStatus("Loading the real numbers from the Sheet…");
  let rows = null;
  try {
    const res = await fetch(CEDAR_ANALYTICS_URL, { redirect: "follow" });
    if (res.ok) rows = cedarParseAnalyticsPayload(await res.json());
  } catch (e) { rows = null; }
  if (rows === null) rows = await cedarLoadAnalyticsViaJsonp(CEDAR_ANALYTICS_URL);
  if (rows === null) {
    setStatus("Could not reach the Sheet just now. Check the web app address in app.js, then refresh this page.");
    cedarRenderAnalytics(null);
    return;
  }
  // The shared web app returns every book's rows (raven, lilith,
  // grimoire, cedar...). Cedar's dashboard must only ever count cedar.
  rows = rows.filter(r => (r.book || "cedar") === "cedar");
  cedarAnalyticsRows = rows;
  const tests = rows.filter(r => r.type === "test_ping").length;
  setStatus("Connected — reading the live Sheet. Test counts (" + tests + ") are not included in any number below.");
  cedarRenderAnalytics(rows);
}
function cedarFmtTime(secs) {
  if (!secs) return "—";
  const m = Math.floor(secs / 60), s = Math.round(secs % 60);
  return m ? m + " min " + s + " sec" : s + " sec";
}
function cedarTopCount(rows, type, n) {
  const map = {};
  rows.filter(r => r.type === type).forEach(r => { map[r.label || "(blank)"] = (map[r.label || "(blank)"] || 0) + (r.value || 1); });
  return Object.keys(map).map(k => ({ label: k, count: map[k] })).sort((a, b) => b.count - a.count).slice(0, n || 10);
}
function cedarBarRows(list, maxLabel) {
  if (!list.length) return "<p>No counts yet in this time range.</p>";
  const max = Math.max.apply(null, list.map(x => x.count));
  return list.map(x =>
    '<div style="margin:0 0 6px;"><span style="display:block; font-size:0.9em;">' + x.label.replace(/</g, "&lt;") + " — <strong>" + x.count + "</strong></span>" +
    '<div style="background:#e8e2cf; height:12px;"><div style="background:#5a7a5a; height:12px; width:' + Math.max(2, Math.round(x.count / max * 100)) + '%;"></div></div></div>'
  ).join("");
}
function cedarRenderAnalytics(rows) {
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  if (!rows) {
    ["an-today", "an-week", "an-month", "an-unique", "an-total", "an-avgtime"].forEach(id => set(id, "—"));
    set("an-summary", "No analytics to show yet.");
    set("an-pages", ""); set("an-referral", ""); set("an-device", ""); set("an-clicks", "");
    return;
  }
  const days = cedarAnalyticsDays;
  const today = cedarToday();
  const cutoff = days ? new Date(Date.now() - (days - 1) * 86400000).toISOString().slice(0, 10) : "0000-00-00";
  const inRange = rows.filter(r => r.type !== "test_ping" && r.day >= cutoff);
  const views = inRange.filter(r => r.type === "page_view");
  const countOn = d => views.filter(r => r.day === d).length;
  const weekStart = new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10);
  const monthStart = today.slice(0, 8) + "01";
  set("an-today", countOn(today));
  set("an-week", views.filter(r => r.day >= weekStart).length);
  set("an-month", views.filter(r => r.day >= monthStart).length);
  set("an-unique", inRange.filter(r => r.type === "first_visit").length);
  set("an-total", views.length);
  const times = inRange.filter(r => r.type === "page_time" && r.value);
  set("an-avgtime", cedarFmtTime(times.length ? times.reduce((a, r) => a + r.value, 0) / times.length : 0));
  set("stat-visits", views.length);
  const pages = cedarTopCount(inRange, "page_view", 10);
  const topPage = pages[0];
  const referral = cedarTopCount(inRange, "referral", 10);
  const device = cedarTopCount(inRange, "device", 10);
  const clicks = cedarTopCount(inRange, "click", 10);
  const rangeWord = days ? "the last " + days + " days" : "all time";
  set("an-summary", "In " + rangeWord + ": " + views.length + " page visits from " +
    inRange.filter(r => r.type === "first_visit").length + " different browsers. " +
    (topPage ? "Most visited page: " + topPage.label + " (" + topPage.count + " visits). " : "No pages visited yet. ") +
    (referral[0] ? "Most people came from " + referral[0].label + ". " : "") +
    (device[0] ? "Most used device: " + device[0].label + ". " : "") +
    (times.length ? "Average time on a page: " + cedarFmtTime(times.reduce((a, r) => a + r.value, 0) / times.length) + "." : ""));
  const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  put("an-pages", cedarBarRows(pages));
  put("an-referral", cedarBarRows(referral));
  put("an-device", cedarBarRows(device));
  put("an-clicks", cedarBarRows(clicks));
  document.querySelectorAll("[data-an-days]").forEach(b => {
    b.style.fontWeight = (parseInt(b.dataset.anDays, 10) === days) ? "bold" : "normal";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initStories(); initLightbox(); initCalendar(); initVolunteer(); initAdmin();
  cedarTrackPageLoad();
  cedarInitClickTracking();
  document.addEventListener("pagehide", cedarSendPageTime);
  document.addEventListener("visibilitychange", () => { if (document.hidden) cedarSendPageTime(); });
  document.querySelectorAll("[data-an-days]").forEach(b => {
    b.addEventListener("click", () => {
      cedarAnalyticsDays = parseInt(b.dataset.anDays, 10) || 0;
      if (cedarAnalyticsRows) cedarRenderAnalytics(cedarAnalyticsRows);
    });
  });
  if (cedarPageName() === "Admin") cedarLoadAnalyticsDashboard();
});
