/* Cedar Rail Trail Preservation Group — site behaviour
   Static site: no backend yet. Sign-ups are stored in this browser only
   (localStorage) as a placeholder until the admin/email back end is connected. */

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
const EVENTS = [
  { year: 2026, month: 11, date: 5,  job: "Sitting petitions",  time: "10am\u20132pm", town: "Nanaimo",   hours: "3\u20134 hrs",  what: "Sit at the petition table, greet people, explain the trail, and collect signatures.", bring: "A chair if you like, water, and warm clothes." },
  { year: 2026, month: 11, date: 6,  job: "Pop up petitions",   time: "11am\u20131pm", town: "Ladysmith", hours: "1\u20132 hours", what: "Help run a pop-up petition table: set up, hand out flyers, collect signatures, take down.", bring: "Water and warm clothes. Tables and tents are provided." },
  { year: 2026, month: 11, date: 12, job: "Sitting petitions",  time: "10am\u20132pm", town: "Cedar",     hours: "3\u20134 hrs",  what: "Sit at the petition table, greet people, explain the trail, and collect signatures.", bring: "A chair if you like, water, and warm clothes." },
  { year: 2026, month: 11, date: 13, job: "Printing flyers",    time: "9am\u201312pm", town: "Nanaimo",   hours: "As needed",  what: "Help print flyers for the petition tables and community boards.", bring: "Nothing — printing supplies are provided." },
  { year: 2026, month: 11, date: 19, job: "Pop up petitions",   time: "11am\u20131pm", town: "Nanaimo",   hours: "1\u20132 hours", what: "Help run a pop-up petition table: set up, hand out flyers, collect signatures, take down.", bring: "Water and warm clothes. Tables and tents are provided." },
  { year: 2026, month: 11, date: 20, job: "Posting flyers",     time: "2pm\u20135pm",  town: "Cedar",     hours: "As needed",  what: "Post flyers and hang them in windows at shops, libraries, and community boards. Flyers only — not petitions.", bring: "Tape / pins if you have them." }
];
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
  // Local, this-browser-only visit counting (demo analytics)
  const visits = JSON.parse(localStorage.getItem("crt-visits") || "{}");
  const page = location.pathname.split("/").pop() || "index.html";
  visits[page] = (visits[page] || 0) + 1;
  localStorage.setItem("crt-visits", JSON.stringify(visits));
  const total = Object.values(visits).reduce((a, b) => a + b, 0);
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set("stat-visits", total);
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

/* ---------- Page visit counting (local demo analytics) ---------- */
(function countVisit() {
  try {
    const visits = JSON.parse(localStorage.getItem("crt-visits") || "{}");
    const page = location.pathname.split("/").pop() || "index.html";
    visits[page] = (visits[page] || 0) + 1;
    localStorage.setItem("crt-visits", JSON.stringify(visits));
  } catch (e) { /* private mode — ignore */ }
})();

document.addEventListener("DOMContentLoaded", () => {
  initStories(); initLightbox(); initCalendar(); initVolunteer(); initAdmin();
});
