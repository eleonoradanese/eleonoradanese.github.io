// year stamp
document.getElementById("year").textContent = new Date().getFullYear();

// open to work date (updates daily)
function fmtDate(lang) {
  const locale = lang === "it" ? "it-IT" : "en-GB";
  return new Date().toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
}
const otwDate = document.getElementById("otwDate");
if (otwDate) otwDate.textContent = "· " + fmtDate(localStorage.getItem("lang") || "en");

// language toggle
function setLang(lang) {
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang === "it" ? "it" : "en";

  // simple text swaps
  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = lang === "it" ? (el.dataset.it || el.dataset.en) : el.dataset.en;
  });

  // show/hide lang blocks (for paragraphs with HTML inside)
  document.querySelectorAll("[data-lang]").forEach(el => {
    el.hidden = el.dataset.lang !== lang;
  });

  // OTW date locale
  if (otwDate) otwDate.textContent = "· " + fmtDate(lang);

  const enBtn = document.getElementById("langEn");
  const itBtn = document.getElementById("langIt");
  if (enBtn) enBtn.classList.toggle("active", lang === "en");
  if (itBtn) itBtn.classList.toggle("active", lang === "it");
}

const savedLang = localStorage.getItem("lang") || "en";
setLang(savedLang);

// reveal on scroll
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    }
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

// mobile burger menu
(() => {
  const nav = document.querySelector(".nav");
  const center = nav && nav.querySelector(".nav__center");
  const right = nav && nav.querySelector(".nav__right");
  if (!nav || !center || !right) return;

  // highlight current page
  const here = location.pathname.split("/").pop() || "index.html";
  const inProject = /\/(projects|talks)\//.test(location.pathname);
  center.querySelectorAll("a").forEach((a) => {
    const target = a.getAttribute("href").split("/").pop();
    const parent = location.pathname.includes("/projects/") ? "productions.html" : "talks.html";
    if (target === here || (inProject && target === parent)) a.setAttribute("aria-current", "page");
  });

  const btn = document.createElement("button");
  btn.className = "nav__burger";
  btn.type = "button";
  btn.setAttribute("aria-label", "Menu");
  btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = "<span></span><span></span><span></span>";
  right.appendChild(btn);

  const setOpen = (open) => {
    document.body.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", String(open));
  };
  btn.addEventListener("click", () => setOpen(!document.body.classList.contains("nav-open")));
  center.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 860) setOpen(false); });
})();
