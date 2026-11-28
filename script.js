(function () {
  var $ = function (id) { return document.getElementById(id); };
  var COLORS = [
    ["#4f7cff", "#7a5cff"], ["#14b8a6", "#3b82f6"], ["#f59e0b", "#ef4444"],
    ["#8b5cf6", "#ec4899"], ["#10b981", "#06b6d4"], ["#f97316", "#eab308"]
  ];

  /* ----- Textes généraux ----- */
  $("brandName").textContent = SITE.brand;
  $("brandAccent").textContent = SITE.brandAccent;
  $("footBrand").textContent = SITE.brand + SITE.brandAccent;
  $("footText").textContent = SITE.footerText;
  $("year").textContent = new Date().getFullYear();
  $("tagline").textContent = SITE.tagline;
  $("heroTitle").textContent = SITE.heroTitle;
  $("heroText").textContent = SITE.heroText;

  var logo = $("logo");
  logo.src = SITE.logo;
  logo.onerror = function () { logo.parentNode.style.display = "none"; };

  /* ----- À propos ----- */
  $("aboutTitle").textContent = SITE.about.title;
  $("aboutName").textContent = SITE.about.name;
  SITE.about.paragraphs.forEach(function (t) {
    var p = document.createElement("p");
    p.textContent = t;
    $("aboutText").appendChild(p);
  });
  if (SITE.about.photo) {
    $("aboutPhoto").src = SITE.about.photo;
    $("aboutPhoto").hidden = false;
  }

  /* ----- Contact ----- */
  $("contactTitle").textContent = SITE.contact.title;
  $("contactText").textContent = SITE.contact.text;
  SITE.contact.links.forEach(function (l) {
    if (!l.url) return;
    var a = document.createElement("a");
    a.textContent = l.label;
    a.href = l.url;
    a.target = "_blank";
    a.rel = "noopener";
    $("contactLinks").appendChild(a);
  });
  if (!$("contactLinks").children.length) $("contactLinks").hidden = true;

  /* ----- Projets ----- */
  function media(p, i) {
    if (p.image) {
      var img = document.createElement("img");
      img.src = p.image;
      img.alt = p.name;
      img.loading = "lazy";
      return img;
    }
    var c = COLORS[i % COLORS.length];
    var d = document.createElement("div");
    d.className = "placeholder";
    d.style.background = "linear-gradient(135deg," + c[0] + "," + c[1] + ")";
    d.textContent = p.name.charAt(0).toUpperCase();
    return d;
  }

  var list = PROJECTS.filter(function (p) { return p.visible !== false; });
  $("empty").hidden = list.length > 0;

  list.forEach(function (p, i) {
    var card = document.createElement("button");
    card.type = "button";
    card.className = "card";

    var m = document.createElement("div");
    m.className = "card-media";
    m.appendChild(media(p, i));

    var b = document.createElement("div");
    b.className = "card-body";
    var h = document.createElement("h3"); h.textContent = p.name;
    var d = document.createElement("p"); d.textContent = p.description;
    var more = document.createElement("span"); more.className = "card-more"; more.textContent = "En savoir plus →";
    b.append(h, d, more);

    card.append(m, b);
    card.addEventListener("click", function () { openModal(p, i); });
    $("grid").appendChild(card);
  });

  /* ----- Fenêtre ----- */
  var lastFocus = null;
  function openModal(p, i) {
    lastFocus = document.activeElement;
    $("mMedia").innerHTML = "";
    $("mMedia").appendChild(media(p, i));
    $("mTitle").textContent = p.name;
    $("mText").textContent = p.details || p.description;
    $("mBtn").textContent = p.buttonLabel || "Voir";
    $("mBtn").href = p.link || "#";
    $("modal").hidden = false;
    document.body.style.overflow = "hidden";
    $("mBtn").focus();
  }
  function closeModal() {
    $("modal").hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  $("modal").addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close")) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !$("modal").hidden) closeModal();
  });

  /* ----- Thème clair / sombre ----- */
  $("themeBtn").addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
})();
