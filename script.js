/* =========================================================
   CONFIG — todos los datos del negocio en un único sitio.
   Los campos marcados "confirmar" son los que Jon aún no
   ha validado del todo. Cambia `enabled` a false para
   ocultarlos hasta tenerlos confirmados por escrito.
   ========================================================= */
const CONFIG = {
  name: "Carnicería Asensio",
  phoneDisplay: "695 78 38 39",
  whatsapp: "34695783839", // sin +, sin espacios
  address: {
    line1: "Arrandegi Kalea, 4",
    line2: "20003 Donostia / San Sebastián",
    mapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJfQW8xU2lUQ0RCTjMSNG3ar8"
  },

  // ⚠️ CONFIRMAR con Jon: hora exacta de cierre (19:30 vs 20:00)
  hours: {
    weekday: "8:00–14:00 / 17:00–19:30", // provisional, confirmar cierre
    saturday: "8:00–14:00",
    note: "Horario de tarde pendiente de confirmar con el propietario."
  },

  // ⚠️ Envíos a domicilio: activar solo si Jon lo confirma
  delivery: { enabled: false },

  // Premio — sí confirmado (placa real en el mostrador)
  award: {
    enabled: true,
    text: {
      es: "2.º Premio · V Campeonato de Hamburguesa Artesana de Gipuzkoa · 2026",
      eu: "2. Saria · V. Gipuzkoako Hanburgesa Artisau Lehiaketa · 2026"
    }
  },

  // ⚠️ Valoración/número de reseñas: confirmar cifra exacta el día de publicar
  rating: { enabled: true, score: "5.0", count: "25" },

  // Reseñas de ejemplo — sustituir por 2 reseñas reales elegidas por Jon
  reviews: [
    { es: "La mejor carne y los mejores callos del País Vasco. Todo estuvo fantástico.", eu: "Euskal Herriko haragirik eta tripakirik onenak. Dena bikaina izan zen." },
    { es: "Producto excelente y trato cercano; los callos, deliciosos.", eu: "Produktu bikaina eta tratu hurbila; tripakiak, ezin hobeak." }
  ],
  googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJfQW8xU2lUQ0RCTjMSNG3ar8",

  // Rutas de imágenes — sustituir por las fotos reales (ver lista al final)
  hero: "/img/hero-asensio.webp",
  gallery: [
    { src: "/img/fachada.webp", alt: { es: "Fachada de Carnicería Asensio en Arrandegi Kalea", eu: "Asensio Harategiaren fatxada, Arrandegi Kalean" } },
    { src: "/img/mostrador.webp", alt: { es: "Mostrador de la carnicería", eu: "Harategiaren mostradorea" } },
    { src: "/img/corte-artesano.webp", alt: { es: "Corte artesano de la carne", eu: "Haragiaren ebaketa artisaua" } },
    { src: "/img/chuleton.webp", alt: { es: "Chuletón de Carnicería Asensio", eu: "Asensio Harategiaren txuletoia" } },
    { src: "/img/hamburguesa-premio.webp", alt: { es: "Hamburguesa artesana premiada", eu: "Hanburgesa artisau saritua" } },
    { src: "/img/txistorra.webp", alt: { es: "Txistorra artesana", eu: "Txistorra artisaua" } }
  ],

  // Bares/restaurantes que compran a Jon — CONFIRMADO por Jon, le gusta la idea (25/08)
  // ⚠️ "Zuazi" pendiente de confirmar ortografía exacta con él, revisar antes de publicar versión final
  suppliers: {
    enabled: true,
    list: ["Casa Urola", "Bar Néstor", "La Rampa", "Itxaropena", "Muxumartin", "Zuazi", "Aitona 1966"]
  },

  // Productos confirmados por Jon (sin huevos)
  products: [
    {
      key: "txuleta",
      es: { title: "Txuleta", body: "Nuestro producto estrella: pieza seleccionada y madurada con el cuidado de siempre." },
      eu: { title: "Txuleta", body: "Gure produktu nagusia: pieza hautatua eta ondua, betiko arretaz." }
    },
    {
      key: "callos",
      es: { title: "Callos caseros", body: "Elaboración propia, receta tradicional de la casa." },
      eu: { title: "Tripakiak", body: "Geuk eginak, betiko errezetarekin." }
    },
    {
      key: "txistorra",
      es: { title: "Txistorra", body: "Txistorra artesana, elaborada en la propia carnicería." },
      eu: { title: "Txistorra", body: "Txistorra artisaua, geuk eginda." }
    },
    {
      key: "hamburguesa",
      es: { title: "Hamburguesa artesana", body: "2.º Premio · V Campeonato de Hamburguesa Artesana de Gipuzkoa 2026." },
      eu: { title: "Hanburgesa artisaua", body: "2. Saria · V. Gipuzkoako Hanburgesa Artisau Lehiaketa 2026." }
    }
  ]
};

/* =========================================================
   TEXTOS ES / EU
   ========================================================= */
const I18N = {
  es: {
    "nav.products": "Productos", "nav.about": "Nosotros", "nav.orders": "Pedidos",
    "nav.reviews": "Reseñas", "nav.visit": "Visítanos",
    "brand.eyebrow": "Harategia · Carnicería",
    "header.whatsapp": "WhatsApp",
    "hero.eyebrow": "En Donostia, desde siempre",
    "hero.title": "Calidad tradicional,<br>sabor incomparable.",
    "hero.sub": "Carne seleccionada con cuidado y el trato cercano de la carnicería de siempre.",
    "hero.cta.order": "Pedir por WhatsApp", "hero.cta.map": "Cómo llegar",
    "specialties.eyebrow": "Lo que trabajamos",
    "specialties.title": "Producto seleccionado, pieza a pieza.",
    "about.eyebrow": "Nuestro local",
    "about.title": "Tradición y cercanía en la Parte Vieja.",
    "about.body": "Somos una carnicería de barrio en el corazón de Donostia. Te ayudamos a elegir el corte y la cantidad para cada ocasión.",
    "suppliers.eyebrow": "Confían en nosotros",
    "suppliers.title": "Proveedores de bares y restaurantes de la Parte Vieja.",
    "order.eyebrow": "Pedidos",
    "order.title": "Haz tu encargo, te respondemos enseguida.",
    "order.sub": "Rellena qué necesitas y preparamos el mensaje ya escrito — solo tienes que enviarlo por WhatsApp.",
    "form.name": "Nombre y apellido", "form.phone": "Teléfono", "form.product": "¿Qué necesitas?",
    "form.qty": "Cantidad o peso", "form.cut": "Tipo de corte", "form.cut.none": "Sin preferencia",
    "form.cut.slices": "En filetes", "form.cut.cubes": "En tacos", "form.cut.whole": "Entero",
    "form.cut.minced": "Picado", "form.cut.other": "Otro (indícalo en observaciones)",
    "form.date": "¿Para cuándo?", "form.time": "¿A qué hora?",
    "form.delivery": "Recogida o envío", "form.delivery.pickup": "Recogida en tienda", "form.delivery.ship": "Envío a domicilio",
    "form.address": "Dirección de envío", "form.notes": "Observaciones (opcional)",
    "form.privacy": 'He leído y acepto la <a href="/privacidad.html" target="_blank">política de privacidad</a>.',
    "form.submit": "Enviar pedido por WhatsApp",
    "form.confirmNote": "El pedido queda confirmado únicamente cuando Carnicería Asensio responda por WhatsApp.",
    "form.error.required": "Este campo es obligatorio.",
    "form.error.phone": "Introduce un teléfono válido.",
    "reviews.eyebrow": "Lo que dicen de nosotros", "reviews.title": "¿Te ha gustado nuestro servicio?",
    "reviews.sub": "Tu opinión nos ayuda a seguir creciendo.", "reviews.cta": "Dejar una reseña en Google",
    "visit.eyebrow": "Visítanos", "visit.mapCta": "Ver ubicación en el mapa →",
    "visit.cta.order": "Pedir por WhatsApp", "visit.cta.call": "Llamar",
    "footer.legal": "Aviso legal", "footer.privacy": "Privacidad", "footer.cookies": "Cookies",
    "hours.weekdayLabel": "Lunes a viernes", "hours.saturdayLabel": "Sábados",
    "award.badge": CONFIG.award.text.es
  },
  eu: {
    "nav.products": "Produktuak", "nav.about": "Gutaz", "nav.orders": "Eskaerak",
    "nav.reviews": "Iritziak", "nav.visit": "Bisitatu",
    "brand.eyebrow": "Harategia",
    "header.whatsapp": "WhatsApp",
    "hero.eyebrow": "Donostian, betidanik",
    "hero.title": "Betiko kalitatea,<br>gustu paregabea.",
    "hero.sub": "Ardura handiz hautatutako haragia eta betiko auzoko harategiaren tratu hurbila.",
    "hero.cta.order": "Eskatu WhatsApp bidez", "hero.cta.map": "Nola iritsi",
    "specialties.eyebrow": "Geuk lantzen duguna",
    "specialties.title": "Pieza bakoitza banan-banan hautatzen dugu.",
    "about.eyebrow": "Gure denda",
    "about.title": "Tradizioa eta hurbiltasuna Alde Zaharrean.",
    "about.body": "Auzoko harategia gara, Donostiaren bihotzean. Une bakoitzerako ebaki eta kantitate egokiena aukeratzen laguntzen dizugu.",
    "suppliers.eyebrow": "Gutaz fio dira",
    "suppliers.title": "Alde Zaharreko taberna eta jatetxeen hornitzailea.",
    "order.eyebrow": "Eskaerak",
    "order.title": "Egin zure eskaera, berehala erantzungo dizugu.",
    "order.sub": "Idatzi zer behar duzun, eta WhatsAppeko mezua prest utziko dizugu — bidali besterik ez duzu egin beharko.",
    "form.name": "Izena eta abizena", "form.phone": "Telefonoa", "form.product": "Zer behar duzu?",
    "form.qty": "Kopurua edo pisua", "form.cut": "Ebaketa mota", "form.cut.none": "Lehentasunik gabe",
    "form.cut.slices": "Xerretan", "form.cut.cubes": "Taco eran", "form.cut.whole": "Osorik",
    "form.cut.minced": "Xehatuta", "form.cut.other": "Beste bat (oharretan)",
    "form.date": "Noiz?", "form.time": "Zer ordutan?",
    "form.delivery": "Dendan jaso ala etxera bidali?", "form.delivery.pickup": "Dendan jaso", "form.delivery.ship": "Etxera bidali",
    "form.address": "Bidalketa helbidea", "form.notes": "Oharrak (aukerakoa)",
    "form.privacy": 'Irakurri eta onartzen dut <a href="/privacidad.html" target="_blank">pribatutasun politika</a>.',
    "form.submit": "Eskaera bidali WhatsApp bidez",
    "form.confirmNote": "Eskaera ez da baieztatutzat joko Asensio Harategiaren erantzuna jaso arte.",
    "form.error.required": "Eremu hau beharrezkoa da.",
    "form.error.phone": "Sartu baliozko telefono bat.",
    "reviews.eyebrow": "Gutaz diotena", "reviews.title": "Gure zerbitzua gustatu zaizu?",
    "reviews.sub": "Zure iritziak hobetzen jarraitzen laguntzen digu.", "reviews.cta": "Utzi iritzia Googlen",
    "visit.eyebrow": "Bisitatu", "visit.mapCta": "Ikusi kokapena mapan →",
    "visit.cta.order": "Eskatu WhatsApp bidez", "visit.cta.call": "Deitu",
    "footer.legal": "Lege oharra", "footer.privacy": "Pribatutasuna", "footer.cookies": "Cookieak",
    "hours.weekdayLabel": "Astelehenetik ostiralera", "hours.saturdayLabel": "Larunbatetan",
    "award.badge": CONFIG.award.text.eu
  }
};

let currentLang = localStorage.getItem("asensio-lang") || "es";

/* =========================================================
   MENSAJE DE WHATSAPP — construido con array + join para
   evitar el bug de caracteres corruptos (el símbolo "�").
   Se usa un guion simple "-" en vez de emoji para máxima
   compatibilidad, y encodeURIComponent al final.
   ========================================================= */
function buildWhatsappOrderMessage(data, lang) {
  const L = lang === "eu"
    ? { greet: "Kaixo, eskaera bat egin nahi dut:", name: "Izena", phone: "Telefonoa",
        product: "Produktua", qty: "Kopurua", cut: "Ebaketa", date: "Eguna", time: "Ordua",
        delivery: "Jasotzea", pickup: "Dendan jaso", ship: "Etxera bidali", address: "Helbidea",
        notes: "Oharrak", closing: "Baiezta al dezakezue eskuragarritasuna eta ordua? Eskerrik asko." }
    : { greet: "Hola, quiero hacer un pedido:", name: "Nombre", phone: "Teléfono",
        product: "Producto", qty: "Cantidad", cut: "Corte", date: "Fecha", time: "Hora",
        delivery: "Entrega", pickup: "Recogida en tienda", ship: "Envío a domicilio", address: "Dirección",
        notes: "Observaciones", closing: "¿Podéis confirmar disponibilidad y hora? Gracias." };

  const lines = [];
  lines.push(L.greet, "");
  lines.push(`- ${L.name}: ${data.name}`);
  lines.push(`- ${L.phone}: ${data.phone}`);
  lines.push(`- ${L.product}: ${data.product}`);
  if (data.qty) lines.push(`- ${L.qty}: ${data.qty}`);
  if (data.cut) lines.push(`- ${L.cut}: ${data.cut}`);
  lines.push(`- ${L.date}: ${data.date}`);
  lines.push(`- ${L.time}: ${data.time}`);
  if (CONFIG.delivery.enabled) {
    lines.push(`- ${L.delivery}: ${data.delivery === "envio" ? L.ship : L.pickup}`);
    if (data.delivery === "envio" && data.address) lines.push(`- ${L.address}: ${data.address}`);
  }
  if (data.notes) lines.push(`- ${L.notes}: ${data.notes}`);
  lines.push("", L.closing);

  return lines.join("\n");
}

function buildWhatsappUrl(message) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}

/* =========================================================
   RENDER — vuelca CONFIG en el DOM según el idioma activo
   ========================================================= */
function applyTranslations(lang) {
  document.documentElement.lang = lang;
  const dict = I18N[lang];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.placeholder = dict[key];
      } else {
        el.innerHTML = dict[key];
      }
    }
  });

  document.querySelectorAll(".lang-btn").forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active);
  });

  // SEO
  const titles = {
    es: "Carnicería Asensio — Donostia / San Sebastián",
    eu: "Asensio Harategia — Donostia"
  };
  const descs = {
    es: "Carnicería tradicional en la Parte Vieja de Donostia. Txuleta, callos caseros, txistorra y hamburguesa artesana premiada. Pedidos por WhatsApp.",
    eu: "Harategia tradizionala Donostiako Alde Zaharrean. Txuleta, etxeko tripakiak, txistorra eta hanburgesa artisau saritua. Eskaerak WhatsApp bidez."
  };
  document.getElementById("seo-title").textContent = titles[lang];
  document.getElementById("seo-desc").setAttribute("content", descs[lang]);

  renderSpecialties(lang);
  renderSuppliers(lang);
  renderGallery(lang);
  renderReviews(lang);
  renderHours(lang);
  renderJsonLd();
  syncWhatsappLinks();
}

function renderSpecialties(lang) {
  const wrap = document.getElementById("specialtyCards");
  wrap.innerHTML = CONFIG.products.map((p, i) => `
    <article class="card">
      <p class="card-index">0${i + 1}</p>
      <h3>${p[lang].title}</h3>
      <p>${p[lang].body}</p>
    </article>
  `).join("");
}

function renderSuppliers(lang) {
  const section = document.getElementById("suppliersSection");
  if (!CONFIG.suppliers.enabled) { section.hidden = true; return; }
  section.hidden = false;
  document.getElementById("suppliersEyebrow").textContent = I18N[lang]["suppliers.eyebrow"];
  document.getElementById("suppliersTitle").textContent = I18N[lang]["suppliers.title"];
  document.getElementById("suppliersList").innerHTML = CONFIG.suppliers.list
    .map(name => `<li>${name}</li>`).join("");
}

function renderGallery(lang) {
  const wrap = document.getElementById("galleryGrid");
  wrap.innerHTML = CONFIG.gallery.map(g => `
    <img src="${g.src}" alt="${g.alt[lang]}" loading="lazy" width="400" height="300">
  `).join("");
}

function renderReviews(lang) {
  const wrap = document.getElementById("reviewsList");
  if (!CONFIG.rating.enabled) { wrap.innerHTML = ""; return; }
  wrap.innerHTML = CONFIG.reviews.map(r => `
    <blockquote class="review-card">
      "${r[lang]}"
      <cite>${CONFIG.rating.score} ★ · ${CONFIG.rating.count} ${lang === "eu" ? "iritzi Googlen" : "reseñas en Google"}</cite>
    </blockquote>
  `).join("");
}

function renderHours(lang) {
  const dict = I18N[lang];
  const wrap = document.getElementById("visitHours");
  wrap.innerHTML = `
    <dt>${dict["hours.weekdayLabel"]}</dt><dd>${CONFIG.hours.weekday}</dd>
    <dt>${dict["hours.saturdayLabel"]}</dt><dd>${CONFIG.hours.saturday}</dd>
  `;
}

function renderJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Butcher",
    "name": CONFIG.name,
    "telephone": "+" + CONFIG.whatsapp,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": CONFIG.address.line1,
      "addressLocality": "Donostia / San Sebastián",
      "postalCode": "20003",
      "addressCountry": "ES"
    }
  };
  document.getElementById("ld-json").textContent = JSON.stringify(data);
}

function syncWhatsappLinks() {
  const baseMsg = currentLang === "eu" ? "Kaixo! Eskaera bat egin nahi dut." : "¡Hola! Quiero hacer un pedido.";
  const url = buildWhatsappUrl(baseMsg);
  ["headerWhatsapp", "heroWhatsapp", "visitWhatsapp", "floatingWhatsapp"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = url;
  });
  document.getElementById("heroMap").href = CONFIG.address.mapsUrl;
  document.getElementById("visitMapLink").href = CONFIG.address.mapsUrl;
  document.getElementById("googleReviewLink").href = CONFIG.googleReviewUrl;
  document.getElementById("visitPhone").textContent = CONFIG.phoneDisplay;
  document.getElementById("visitAddress").textContent = CONFIG.address.line1;
  document.getElementById("visitAddress2").textContent = CONFIG.address.line2;
}

/* =========================================================
   INIT
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // Premio: mostrar solo si está confirmado
  if (CONFIG.award.enabled) document.getElementById("awardBadge").hidden = false;

  // Envíos: mostrar campos solo si está activado
  if (CONFIG.delivery.enabled) {
    document.getElementById("deliveryField").hidden = false;
  }
  document.getElementById("f-delivery")?.addEventListener("change", e => {
    document.getElementById("addressField").hidden = e.target.value !== "envio";
  });

  applyTranslations(currentLang);

  // Selector de idioma
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentLang = btn.dataset.lang;
      localStorage.setItem("asensio-lang", currentLang);
      applyTranslations(currentLang);
    });
  });

  // Menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", open);
  });
  mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", false);
  }));

  // Formulario
  const form = document.getElementById("orderForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll(".field-error").forEach(el => el.textContent = "");

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const product = form.product.value.trim();
    const date = form.date.value;
    const time = form.time.value;
    const privacy = form.privacy.checked;

    const setError = (fieldId, msg) => {
      const el = form.querySelector(`[data-error-for="${fieldId}"]`);
      if (el) el.textContent = msg;
      valid = false;
    };

    const dict = I18N[currentLang];
    if (!name) setError("f-name", dict["form.error.required"]);
    const phoneClean = phone.replace(/[\s()-]/g, "");
    if (!/^(\+?34)?[6-9]\d{8}$/.test(phoneClean)) setError("f-phone", dict["form.error.phone"]);
    if (!product) setError("f-product", dict["form.error.required"]);
    if (!date) setError("f-date", dict["form.error.required"]);
    if (!time) setError("f-time", dict["form.error.required"]);
    if (!privacy) setError("f-privacy", dict["form.error.required"]);

    if (!valid) return;

    const cutSelect = form.cut;
    const cutLabel = cutSelect.value ? cutSelect.options[cutSelect.selectedIndex].text : "";

    const message = buildWhatsappOrderMessage({
      name, phone, product,
      qty: form.qty.value.trim(),
      cut: cutLabel,
      date, time,
      delivery: form.delivery ? form.delivery.value : "recogida",
      address: form.address ? form.address.value.trim() : "",
      notes: form.notes.value.trim()
    }, currentLang);

    window.open(buildWhatsappUrl(message), "_blank", "noopener");
  });
});
