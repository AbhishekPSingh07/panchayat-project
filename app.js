(() => {
const LANGS = ["en", "mr", "hi"];
let L = 0;
try { L = Math.max(0, LANGS.indexOf(localStorage.getItem("lang"))); } catch {}
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const t = v => esc(Array.isArray(v) ? v[L] || v[0] : v ?? "");
const T = (...v) => t(v);
const n = x => Number(x).toLocaleString("en-IN");
const rs = x => "₹ " + n(x);
const $ = id => document.getElementById(id);
const pop = GP.population;

const PAGES = {
  "": ["Home", "मुख्यपृष्ठ", "मुख्यपृष्ठ"],
  about: ["About Us", "आमच्याबद्दल", "हमारे बारे में"],
  administration: ["Administration", "प्रशासन", "प्रशासन"],
  services: ["Services", "नागरिक सेवा", "नागरिक सेवाएं"],
  funds: ["Funds & Expenditure", "निधी व खर्च", "निधि और व्यय"],
  works: ["Development Works", "विकासकामे", "विकास कार्य"],
  rti: ["RTI", "माहिती अधिकार", "सूचना का अधिकार"],
  contact: ["Contact", "संपर्क", "संपर्क"],
};
const gpName = () => T(`Gram Panchayat ${GP.village[0]}`, `ग्रामपंचायत ${GP.village[1]}`, `ग्राम पंचायत ${GP.village[2]}`);
const place = () => T(`Taluka ${GP.taluka[0]}, District ${GP.district[0]}`, `तालुका ${GP.taluka[1]}, जिल्हा ${GP.district[1]}`, `तालुका ${GP.taluka[2]}, जिला ${GP.district[2]}`);
const empty = s => `<p class="empty">${s}</p>`;
const pending = () => T("Not yet published", "अद्याप प्रकाशित नाही", "अभी प्रकाशित नहीं");

// Line icons, 24x24
const ICON = {
  "": '<path d="M3 11l9-8 9 8v10h-6v-7H9v7H3z"/>',
  about: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',
  administration: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7M16 4a4 4 0 010 8M18 14c3 1 4 4 4 7"/>',
  services: '<path d="M6 2h8l5 5v15H6zM14 2v5h5M9 14l2 2 4-4"/>',
  funds: '<path d="M7 4h11M7 9h11M7 4h3c6 0 6 9 0 9H7l8 8"/>',
  works: '<path d="M5 21V3h14v18M2 21h20M9 7h1M14 7h1M9 11h1M14 11h1M10 21v-5h4v5"/>',
  rti: '<path d="M6 2h8l5 5v15H6zM14 2v5h5M9 12h7M9 16h7"/>',
  contact: '<path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4c0 1-1 2-2 2A17 17 0 013 5c0-1 1-2 2-2z"/>',
  male: '<circle cx="12" cy="7" r="4"/><path d="M5 21c0-5 3-8 7-8s7 3 7 8"/>',
  female: '<circle cx="12" cy="7" r="4"/><path d="M12 12l-6 9h12z"/>',
  bell: '<path d="M6 17V10a6 6 0 0112 0v7l2 1H4zM10 21h4"/>',
  prev: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>',
  pause: '<path d="M9 5v14M15 5v14"/>', play: '<path d="M8 5l11 7-11 7z"/>',
};
const icon = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;

const stats = () => `<dl class="stats">${[
  [["Total Population", "एकूण लोकसंख्या", "कुल जनसंख्या"], pop.total, "administration"],
  [["Total Families", "एकूण कुटुंबे", "कुल परिवार"], pop.families, ""],
  [["Total Male", "एकूण पुरुष", "कुल पुरुष"], pop.male, "male"],
  [["Total Female", "एकूण महिला", "कुल महिला"], pop.female, "female"],
].map(([k, v, i]) => `<div><dt>${t(k)}</dt><dd>${icon(i)}${n(v)}</dd></div>`).join("")}</dl>`;

const person = o => `<article class="person"><div class="photo">${o.photo
  ? `<img src="${esc(o.photo)}" alt="">`
  : `<svg viewBox="0 0 24 25" fill="currentColor" aria-hidden="true"><circle cx="12" cy="10" r="4.5"/><path d="M3 25c0-6 4-9 9-9s9 3 9 9z"/></svg>`}</div><h3>${t(o.name)}</h3><p>${t(o.role)}</p></article>`;
const people = () => `<div class="people">${GP.officials.map(person).join("")}</div>`;
const ministers = () => `<div class="people five">${GP.ministers.slice(0, 5).map(person).join("")}</div>` +
  (GP.ministers.length > 5 ? `<div class="people">${GP.ministers.slice(5).map(person).join("")}</div>` : "");

const notices = () => GP.notices.length
  ? `<ul class="news">${GP.notices.map(x => `<li>${icon("bell")}<span>${x.file ? `<a href="${esc(x.file)}">${t(x.text)}</a>` : t(x.text)}</span>${x.date ? `<small>${esc(x.date.split("-").reverse().join("/"))}</small>` : ""}</li>`).join("")}</ul>`
  : empty(T("No notices have been published yet.", "अद्याप कोणतीही सूचना प्रकाशित केलेली नाही.", "अभी तक कोई सूचना प्रकाशित नहीं हुई है।"));

const carousel = () => `<div class="carousel" role="region" aria-roledescription="carousel" aria-label="${gpName()}">${GP.slides.map(s =>
  `<div class="slide" inert><img src="${esc(s.photo)}" alt=""><div><h2>${t(s.title)}</h2><p>${t(s.text)}</p><a class="btn" href="#/${esc(s.page)}">${t(s.button)}</a></div></div>`).join("")}
  <button type="button" class="arrow prev" data-step="-1" aria-label="${T("Previous slide", "मागील स्लाइड", "पिछली स्लाइड")}">${icon("prev")}</button>
  <button type="button" class="arrow next" data-step="1" aria-label="${T("Next slide", "पुढील स्लाइड", "अगली स्लाइड")}">${icon("next")}</button>
  <div class="dots">${GP.slides.map((_, i) => `<button type="button" data-go="${i}" aria-label="${T(`Go to slide ${i + 1}`, `स्लाइड ${i + 1} वर जा`, `स्लाइड ${i + 1} पर जाएं`)}"></button>`).join("")}</div>
  <div class="count"><span></span><button type="button" data-play></button></div></div>`;

let slide = 0, timer = 0, playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
function showSlide(i) {
  const c = document.querySelector(".carousel");
  clearInterval(timer);
  if (!c) return;
  const total = GP.slides.length;
  slide = (i + total) % total;
  c.querySelectorAll(".slide").forEach((e, j) => { e.classList.toggle("on", j === slide); e.inert = j !== slide; });
  c.querySelectorAll("[data-go]").forEach((e, j) => j === slide ? e.setAttribute("aria-current", "true") : e.removeAttribute("aria-current"));
  c.querySelector(".count span").textContent = `${slide + 1} / ${total}`;
  const p = c.querySelector("[data-play]");
  p.innerHTML = icon(playing ? "pause" : "play");
  p.setAttribute("aria-label", playing ? ["Pause", "थांबवा", "रोकें"][L] : ["Play", "सुरू करा", "चलाएं"][L]);
  if (playing && total > 1) timer = setInterval(() => showSlide(slide + 1), GP.slideSeconds * 1000);
}

const facts = rows => `<div class="scroll"><table class="facts"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${t(k)}</th><td>${v}</td></tr>`).join("")}</tbody></table></div>`;
const head = (k, intro) => `<h1>${t(PAGES[k])}</h1><p>${intro}</p>`;

const worksTable = status => {
  const w = GP.works.filter(x => x.status === status);
  if (!w.length) return empty(status === "ongoing"
    ? T("Ongoing works have not been published yet.", "सुरू असलेल्या कामांची माहिती अद्याप प्रकाशित केलेली नाही.", "जारी कार्यों की जानकारी अभी प्रकाशित नहीं हुई है।")
    : T("Completed works have not been published yet.", "पूर्ण झालेल्या कामांची माहिती अद्याप प्रकाशित केलेली नाही.", "पूर्ण कार्यों की जानकारी अभी प्रकाशित नहीं हुई है।"));
  return `<div class="scroll"><table><thead><tr><th>${T("Work", "काम", "कार्य")}</th><th>${T("Year", "वर्ष", "वर्ष")}</th><th>${T("Fund", "निधी", "निधि")}</th><th class="num">${T("Cost", "खर्च", "लागत")}</th></tr></thead><tbody>${w.map(x => `<tr><td>${t(x.name)}</td><td>${esc(x.year)}</td><td>${t(x.fund)}</td><td class="num">${rs(x.cost)}</td></tr>`).join("")}</tbody></table></div>`;
};

const VIEWS = {
  "": () => `<h1 class="sr">${gpName()}</h1>${carousel()}
    <div class="wrap home">
    <section class="flash"><h2>${icon("bell")}${T("Flash News", "ताज्या बातम्या", "ताजा समाचार")}</h2>${notices()}</section>
    <section><h2 class="mid">${T("Honorable Ministers and Officials", "माननीय मंत्री व अधिकारी", "माननीय मंत्री और अधिकारी")}</h2>${ministers()}</section>
    <section><h2 class="mid">${T("Our Gram Panchayat", "आपली ग्रामपंचायत", "हमारी ग्राम पंचायत")}</h2>${people()}</section>
    <section>${stats()}</section>
    <section><h2 class="mid">${T("Village at a Glance", "एका दृष्टिक्षेपात गाव", "एक नजर में गांव")}</h2><div class="cards glance">${[
      ["about", n(pop.total), ["Total village population", "गावाची एकूण लोकसंख्या", "गांव की कुल जनसंख्या"]],
      ["services", GP.services.length, ["Available services", "उपलब्ध सेवा", "उपलब्ध सेवाएं"]],
      ["works", GP.works.length || pending(), ["Ongoing and completed works", "सुरू असलेली व पूर्ण झालेली कामे", "जारी और पूर्ण कार्य"]],
      ["funds", GP.funds.length ? rs(GP.funds.reduce((a, f) => a + Number(f.received), 0)) : pending(), ["Funds received and expenditure", "प्राप्त निधी व खर्च", "प्राप्त निधि और व्यय"]],
      ["rti", GP.rtiDocuments.length, ["Topics under the RTI Act", "माहिती अधिकार अधिनियमातील विषय", "सूचना का अधिकार अधिनियम के विषय"]],
      ["contact", t(GP.taluka), ["How to reach the office", "कार्यालयाशी संपर्क", "कार्यालय से संपर्क"]],
    ].map(([k, v, d]) => `<a class="card" href="#/${k}">${icon(k)}<h3>${t(PAGES[k])}</h3><strong>${v}</strong><p>${t(d)}</p></a>`).join("")}</div></section></div>`,

  about: () => head("about", T("General information about the village and its Gram Panchayat.", "गाव व ग्रामपंचायतीची सर्वसाधारण माहिती.", "गांव और ग्राम पंचायत की सामान्य जानकारी।")) +
    `<section>${facts([
      [["Village", "गाव", "गांव"], t(GP.village)],
      [["Panchayat Samiti", "पंचायत समिती", "पंचायत समिति"], t(GP.samiti)],
      [["Taluka", "तालुका", "तालुका"], t(GP.taluka)],
      [["District", "जिल्हा", "जिला"], t(GP.district)],
      [["State", "राज्य", "राज्य"], t(GP.state)],
      ...GP.officials.map(o => [o.role, t(o.name)]),
    ])}</section><section><h2>${T("Population", "लोकसंख्या", "जनसंख्या")}</h2>${stats()}</section>`,

  administration: () => head("administration", T("Elected representatives and officer of the Gram Panchayat.", "ग्रामपंचायतीचे लोकप्रतिनिधी व अधिकारी.", "ग्राम पंचायत के निर्वाचित प्रतिनिधि और अधिकारी।")) + `<section>${people()}</section>`,

  services: () => head("services", T("Apply at the Gram Panchayat office. Ask there for the documents, fee and time needed for each service.", "ग्रामपंचायत कार्यालयात अर्ज करा. प्रत्येक सेवेसाठी लागणारी कागदपत्रे, शुल्क व कालावधी तेथे विचारा.", "ग्राम पंचायत कार्यालय में आवेदन करें। हर सेवा के लिए जरूरी दस्तावेज, शुल्क और समय वहीं पूछें।")) +
    `<section class="cards">${GP.services.map(s => `<div class="card"><h3>${t(s.name)}</h3><p>${t(s.about)}</p></div>`).join("")}</section>`,

  funds: () => {
    const sum = k => GP.funds.reduce((a, f) => a + Number(f[k]), 0);
    return head("funds", T("Funds received by the Gram Panchayat and how they were spent.", "ग्रामपंचायतीला प्राप्त निधी व त्याचा खर्च.", "ग्राम पंचायत को प्राप्त निधि और उसका व्यय।")) + `<section>${GP.funds.length
      ? `<div class="scroll"><table><thead><tr><th>${T("Year", "वर्ष", "वर्ष")}</th><th>${T("Source", "निधीचा स्रोत", "निधि का स्रोत")}</th><th class="num">${T("Received", "प्राप्त", "प्राप्त")}</th><th class="num">${T("Spent", "खर्च", "व्यय")}</th><th class="num">${T("Balance", "शिल्लक", "शेष")}</th></tr></thead><tbody>${GP.funds.map(f => `<tr><td>${esc(f.year)}</td><td>${t(f.source)}</td><td class="num">${rs(f.received)}</td><td class="num">${rs(f.spent)}</td><td class="num">${rs(f.received - f.spent)}</td></tr>`).join("")}</tbody><tfoot><tr><td colspan="2">${T("Total", "एकूण", "कुल")}</td><td class="num">${rs(sum("received"))}</td><td class="num">${rs(sum("spent"))}</td><td class="num">${rs(sum("received") - sum("spent"))}</td></tr></tfoot></table></div>`
      : empty(T("Fund and expenditure details have not been published yet.", "निधी व खर्चाचा तपशील अद्याप प्रकाशित केलेला नाही.", "निधि और व्यय का विवरण अभी प्रकाशित नहीं हुआ है।"))}</section>`;
  },

  works: () => head("works", T("Works carried out by the Gram Panchayat.", "ग्रामपंचायतीमार्फत केली जाणारी कामे.", "ग्राम पंचायत द्वारा किए जाने वाले कार्य।")) +
    `<section><h2>${T("Ongoing works", "सुरू असलेली कामे", "जारी कार्य")}</h2>${worksTable("ongoing")}</section><section><h2>${T("Completed works", "पूर्ण झालेली कामे", "पूर्ण कार्य")}</h2>${worksTable("completed")}</section>`,

  rti: () => head("rti", T("Information under the Right to Information Act, 2005 is published on the office notice board and on this website.", "माहितीचा अधिकार अधिनियम, २००५ नुसार माहिती कार्यालयाच्या सूचना फलकावर व या संकेतस्थळावर प्रसिद्ध केली जाते.", "सूचना का अधिकार अधिनियम, 2005 के अनुसार जानकारी कार्यालय के सूचना पट्ट और इस वेबसाइट पर प्रकाशित की जाती है।")) +
    `<section><h2>${T("How to ask for information", "माहिती कशी मागावी", "जानकारी कैसे मांगें")}</h2><ol class="steps">${[
      ["Write an application to the Public Information Officer of the Gram Panchayat, saying what information you need.", "ग्रामपंचायतीच्या जन माहिती अधिकाऱ्यांकडे हवी असलेली माहिती नमूद करून लेखी अर्ज करा.", "ग्राम पंचायत के जन सूचना अधिकारी को लिखित आवेदन दें और बताएं कि कौन सी जानकारी चाहिए।"],
      ["Pay the application fee. Applicants below the poverty line do not pay it.", "अर्ज शुल्क भरा. दारिद्र्यरेषेखालील अर्जदारांना शुल्क नाही.", "आवेदन शुल्क भरें। गरीबी रेखा से नीचे के आवेदकों को शुल्क नहीं देना होता।"],
      ["A reply is normally due within 30 days.", "साधारणपणे ३० दिवसांच्या आत उत्तर मिळणे अपेक्षित आहे.", "सामान्यतः 30 दिनों के भीतर उत्तर मिलना चाहिए।"],
      ["If there is no reply or you disagree with it, file a first appeal within 30 days.", "उत्तर न मिळाल्यास किंवा ते मान्य नसल्यास ३० दिवसांच्या आत प्रथम अपील करा.", "उत्तर न मिले या आप उससे असहमत हों, तो 30 दिनों के भीतर प्रथम अपील करें।"],
    ].map(s => `<li>${t(s)}</li>`).join("")}</ol></section>
    <section><h2>${T("Published information, Section 4(1)(b)", "प्रसिद्ध माहिती, कलम ४(१)(ब)", "प्रकाशित जानकारी, धारा 4(1)(b)")}</h2><ul class="list">${GP.rtiDocuments.map((d, i) => `<li><span>${i + 1}. ${t(d.name)}</span>${d.file ? `<a href="${esc(d.file)}">${T("Open", "पहा", "देखें")}</a>` : `<small>${pending()}</small>`}</li>`).join("")}</ul></section>`,

  contact: () => {
    const c = GP.contact, q = encodeURIComponent(`${GP.village[0]}, ${GP.taluka[0]}, ${GP.district[0]}, ${GP.state[0]}`);
    return head("contact", T("Visit the Gram Panchayat office or get in touch.", "ग्रामपंचायत कार्यालयास भेट द्या किंवा संपर्क साधा.", "ग्राम पंचायत कार्यालय आएं या संपर्क करें।")) + `<section>${facts([
      [["Address", "पत्ता", "पता"], `${gpName()}, ${place()}, ${t(GP.state)}${c.pincode ? " - " + esc(c.pincode) : ""}`],
      [["Phone", "दूरध्वनी", "फोन"], c.phone ? `<a href="tel:${esc(c.phone)}">${esc(c.phone)}</a>` : pending()],
      [["Email", "ईमेल", "ईमेल"], c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : pending()],
      [["Office hours", "कार्यालयीन वेळ", "कार्यालय समय"], c.hours ? t(c.hours) : pending()],
    ])}</section><p><a href="https://www.google.com/maps/search/?api=1&query=${q}">${T("Search on Google Maps", "Google Maps वर शोधा", "Google Maps पर खोजें")}</a></p>`;
  },
};

const route = () => { const k = location.hash.replace(/^#\/?/, ""); return Object.hasOwn(VIEWS, k) ? k : ""; };

function render() {
  const k = route();
  document.documentElement.lang = LANGS[L];
  document.title = (k ? new DOMParser().parseFromString(t(PAGES[k]), "text/html").body.textContent + " | " : "") + `${["Gram Panchayat", "ग्रामपंचायत", "ग्राम पंचायत"][L]} ${GP.village[L]}`;
  $("skip").textContent = ["Skip to content", "मुख्य मजकुराकडे जा", "मुख्य सामग्री पर जाएं"][L];
  const nav = Object.keys(PAGES).map(p => `<a href="#/${p}"${p === k ? ' aria-current="page"' : ""}>${icon(p)}${t(PAGES[p])}</a>`).join("");
  $("header").innerHTML = `<div class="top"><div class="wrap">${T(`Welcome to Digital ${GP.village[0]}`, `डिजिटल ${GP.village[1]} मध्ये आपले स्वागत आहे`, `डिजिटल ${GP.village[2]} में आपका स्वागत है`)}</div></div><div class="wrap brand"><a href="#/"><img src="logo.svg" alt=""><span><strong>${gpName()}</strong>${place()}</span></a><div class="lang" role="group" aria-label="Language">${["English", "मराठी", "हिंदी"].map((x, i) => `<button type="button" lang="${LANGS[i]}" data-l="${i}" aria-pressed="${i === L}">${x}</button>`).join("")}</div><button type="button" class="menu" aria-expanded="false" aria-controls="nav">${T("Menu", "मेनू", "मेनू")}</button></div><nav class="main" id="nav"><div class="wrap">${nav}</div></nav>`;
  $("main").innerHTML = k ? `<div class="wrap page">${VIEWS[k]()}</div>` : VIEWS[""]();
  $("footer").innerHTML = `<div class="wrap"><div class="cols"><div><h2>${t(PAGES.about)}</h2><p>${T(`Gram Panchayat ${GP.village[0]} is committed to transparent governance and citizen-centric services.`, `ग्रामपंचायत ${GP.village[1]} पारदर्शक प्रशासन व नागरिककेंद्रित सेवांसाठी कटिबद्ध आहे.`, `ग्राम पंचायत ${GP.village[2]} पारदर्शी शासन और नागरिक-केंद्रित सेवाओं के लिए प्रतिबद्ध है।`)}</p></div><div><h2>${T("Pages", "पृष्ठे", "पृष्ठ")}</h2>${nav.replace(/ aria-current="page"/, "")}</div><div><h2>${T("Government links", "शासकीय दुवे", "सरकारी लिंक")}</h2>${GP.links.map(([a, u]) => `<a href="${esc(u)}">${esc(a)}</a>`).join("")}</div><div><h2>${t(PAGES.contact)}</h2><p>${gpName()}, ${place()}, ${t(GP.state)}</p>${GP.contact.phone ? `<a href="tel:${esc(GP.contact.phone)}">${esc(GP.contact.phone)}</a>` : ""}${GP.contact.email ? `<a href="mailto:${esc(GP.contact.email)}">${esc(GP.contact.email)}</a>` : ""}</div></div><p class="copy">© ${new Date().getFullYear()} ${gpName()}</p></div>`;
  showSlide(slide);
}

$("header").addEventListener("click", e => {
  const l = e.target.closest("[data-l]"), m = e.target.closest(".menu");
  if (l) { L = +l.dataset.l; try { localStorage.setItem("lang", LANGS[L]); } catch {} render(); document.querySelector(`[data-l="${L}"]`).focus(); }
  if (m) m.setAttribute("aria-expanded", $("nav").classList.toggle("open"));
});
$("main").addEventListener("click", e => {
  const b = e.target.closest(".carousel button");
  if (!b) return;
  if (b.dataset.step) showSlide(slide + +b.dataset.step);
  else if (b.dataset.go) showSlide(+b.dataset.go);
  else { playing = !playing; showSlide(slide); }
});
$("skip").addEventListener("click", e => { e.preventDefault(); $("main").focus(); });
addEventListener("hashchange", () => { render(); scrollTo({ top: 0, behavior: "instant" }); $("main").focus({ preventScroll: true }); });
render();
})();
