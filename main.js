(() => {
  const root = document.documentElement;

  const copy = {
    es: {
      brand: "Yael Ramírez",
      navAbout: "Sobre mí",
      navStudies: "Mis estudios",
      navExperience: "Mi experiencia actual",
      navContact: "Contacto",
      menuAria: "Abrir menú",
      heroEyebrow: "Desarrollador Full Stack",
      heroTitle: "Yael Ramírez",
      heroLead:
        "Desarrollador full-stack con experiencia en frontend (HTML, CSS, JavaScript, React), backend (Node.js, Express, APIs REST) y bases de datos (PostgreSQL, MongoDB). Durante el último año también he trabajado a fondo en CRO (Conversion Rate Optimization): construir y validar variantes de tests A/B para que las páginas de ecommerce conviertan mejor — principalmente en Shopify y también en otras tiendas, con QA cuidadoso y colaboración clara en equipos remotos.",
      langLine:
        "Idiomas: Español (nativo) · Inglés (avanzado)",
      ctaExperience: "Ver experiencia",
      ctaContact: "Contacto",
      statTests: "tests A/B entregados",
      statFigma: "variantes Figma implementadas",
      statHours: "hrs de bootcamp full-stack",
      studiesEyebrow: "Formación",
      studiesTitle: "Mis estudios",
      studiesDesc:
        "Bootcamp de desarrollo web full-stack en TripleTen — más de 800 horas de formación estructurada en frontend, backend y despliegue.",
      tripletenTitle: "TripleTen — Web Developer",
      badgeBootcamp: "+800 horas",
      tripletenDates:
        "Mayo 2025 – Abril 2026 · Credencial 202601WDES0004118",
      tripletenBody:
        "Programa intensivo Web Developer (más de 800 horas en 19 módulos): HTML, CSS, diseño responsive, JavaScript, POO, React, Node.js, Express, MongoDB, APIs REST, autenticación y proyecto final full-stack. El certificado incluye HTML, CSS, DOM, React, Vite, Figma, Node.js, Express.js, MongoDB, REST API, JSON, GitHub y Jest.",
      study1: "Fundamentos frontend, semántica e interfaces responsive",
      study2: "JavaScript, DOM, POO y APIs asíncronas",
      study3: "React: routing, estado y frontends autenticados",
      study4: "Node.js / Express, MongoDB, REST y proyecto final",
      certCaption:
        "Certificado TripleTen — Desarrollador web (Mayo 2025 – Abril 2026)",
      expEyebrow: "Trabajo profesional",
      expTitle: "Mi experiencia actual",
      expDesc:
        "Durante el último año he trabajado como desarrollador frontend CRO en varias marcas de ecommerce — principalmente Shopify, y también otras plataformas: implemento variantes de tests A/B a partir de Figma, hago QA y acompaño los tests hasta sus resultados en vivo.",
      croTitle: "CRO / A/B testing — ecommerce",
      badgeCurrent: "Actual",
      croBody:
        "CRO (Conversion Rate Optimization) significa mejorar cuántos visitantes completan un objetivo — normalmente una compra — mediante experimentos controlados. Implemento y mantengo tests A/B para varias empresas dentro de una agencia CRO: páginas de producto, colecciones, carrito, checkout y componentes de todo el sitio, principalmente en Shopify y también en otras tiendas. Colaboro con diseñadores, analistas y estrategas en decisiones basadas en datos. Las marcas son grandes y fácilmente reconocibles; no publico URLs ni capturas por confidencialidad.",
      metricTests: "tests A/B desarrollados",
      metricFigma: "diseños / variantes en Figma",
      metricQaValue: "QA completo",
      metricQa: "en cada test desde el inicio",
      croPractice: "Qué hago",
      cro1: "Implementar variantes a partir de especificaciones y Figma (HTML/CSS/JS — principalmente Shopify, también otras plataformas)",
      cro2: "QA manual en desktop y mobile: layout, estados vacíos, casos límite e integridad del control",
      cro3: "Seguir los tests hasta el análisis; cuando una variante gana, el equipo la lleva al 100%",
      cro4: "Coordinar builds, revisiones y entregas en el flujo CRO del equipo",
      toolsTitle: "Herramientas",
      stackTitle: "Lenguajes y stack",
      stackExtra: "También: REST APIs",
      proEyebrow: "Proyecto",
      proTitle: "WeddingOS",
      badgeProduct: "Full-stack",
      weddingBody:
        "App para organizar bodas: invitados, presupuesto, timeline y planificación. Frontend en React y API en Node con PostgreSQL.",
      wedding1: "React, Vite, Tailwind y React Router",
      wedding2: "Node / Express, PostgreSQL (Prisma), JWT",
      wedding3: "Recuperación de contraseña por correo",
      wedding4: "APIs REST, Git y GitHub",
      viewApp: "Abrir app",
      viewCode: "Ver código",
      acadEyebrow: "Bootcamp",
      acadTitle: "Around the U.S.",
      acadDesc: "Proyecto final del bootcamp de TripleTen.",
      badgeAcademic: "Académico",
      aroundBody:
        "App para compartir lugares. React + API Express + MongoDB. Auth con JWT, perfiles, likes y permisos. Desplegada en Google Cloud con Nginx, PM2 y HTTPS.",
      around1: "API REST con validación Celebrate/Joi",
      around2: "Auth JWT + bcrypt y rutas protegidas",
      around3: "Deploy: Nginx, PM2, Let’s Encrypt",
      contactEyebrow: "Contacto",
      contactTitle: "Contacto",
      contactDesc: "Correo, GitHub o Upwork.",
      emailLabel: "Correo",
      upworkCta: "Ver perfil",
    },
    en: {
      brand: "Yael Ramírez",
      navAbout: "About me",
      navStudies: "My studies",
      navExperience: "My current experience",
      navContact: "Contact",
      menuAria: "Open menu",
      heroEyebrow: "Full-Stack Developer",
      heroTitle: "Yael Ramírez",
      heroLead:
        "Full-stack developer with experience in frontend (HTML, CSS, JavaScript, React), backend (Node.js, Express, REST APIs), and databases (PostgreSQL, MongoDB). Over the past year I’ve also worked deeply in CRO — Conversion Rate Optimization: building and validating A/B test variants so ecommerce pages convert better — mostly on Shopify, plus other storefronts, with careful QA and clear collaboration in remote teams.",
      langLine:
        "Languages: Spanish (native) · English (advanced)",
      ctaExperience: "View experience",
      ctaContact: "Contact",
      statTests: "A/B tests shipped",
      statFigma: "Figma variants implemented",
      statHours: "hrs full-stack bootcamp",
      studiesEyebrow: "Education",
      studiesTitle: "My studies",
      studiesDesc:
        "Full-stack web development bootcamp at TripleTen — more than 800 hours of structured training in frontend, backend, and deployment.",
      tripletenTitle: "TripleTen — Web Developer",
      badgeBootcamp: "+800 hours",
      tripletenDates:
        "May 2025 – April 2026 · Credential ID 202601WDES0004118",
      tripletenBody:
        "Intensive Web Developer program (more than 800 hours across 19 modules): HTML, CSS, responsive design, JavaScript, OOP, React, Node.js, Express, MongoDB, REST APIs, authentication, and a final full-stack project. Skills listed on the certificate include HTML, CSS, DOM, React, Vite, Figma, Node.js, Express.js, MongoDB, REST API, JSON, GitHub, and Jest.",
      study1: "Frontend foundations, semantics, and responsive UI",
      study2: "JavaScript, DOM, OOP, and async APIs",
      study3: "React routing, state, and authenticated frontends",
      study4: "Node.js / Express, MongoDB, REST, and final project",
      certCaption:
        "TripleTen certificate — Web Developer (May 2025 – April 2026)",
      expEyebrow: "Professional work",
      expTitle: "My current experience",
      expDesc:
        "For the past year I have worked as a CRO frontend developer across multiple ecommerce brands — mostly Shopify, plus other platforms: implementing A/B test variants from Figma, running QA, and supporting tests through to live results.",
      croTitle: "CRO / A/B testing — ecommerce",
      badgeCurrent: "Current",
      croBody:
        "CRO (Conversion Rate Optimization) means improving how many visitors complete a goal — usually a purchase — through controlled experiments. I implement and maintain A/B tests for multiple companies inside a CRO agency: product pages, collections, cart, checkout surfaces, and site-wide components, mostly on Shopify and also on other storefronts. I collaborate with designers, analysts, and strategists on data-driven decisions. Client brands are large and easily recognizable; live URLs and screenshots are not shared here under confidentiality.",
      metricTests: "A/B tests developed",
      metricFigma: "Figma designs / variants",
      metricQaValue: "Full QA",
      metricQa: "on every test since day one",
      croPractice: "What I do",
      cro1: "Implement experiment variants from specs and Figma (HTML/CSS/JS — mostly Shopify, also other platforms)",
      cro2: "Manual QA on desktop and mobile: layout, empty states, edge cases, control integrity",
      cro3: "Follow tests through analysis; when a variant wins, the team rolls it out to 100%",
      cro4: "Coordinate builds, reviews, and handoffs in the team CRO workflow",
      toolsTitle: "Tools",
      stackTitle: "Languages & stack",
      stackExtra: "Also: REST APIs",
      proEyebrow: "Project",
      proTitle: "WeddingOS",
      badgeProduct: "Full-stack",
      weddingBody:
        "Wedding planning app: guests, budget, timeline and planning. React frontend and Node API with PostgreSQL.",
      wedding1: "React, Vite, Tailwind and React Router",
      wedding2: "Node / Express, PostgreSQL (Prisma), JWT",
      wedding3: "Password recovery by email",
      wedding4: "REST APIs, Git and GitHub",
      viewApp: "Open app",
      viewCode: "View code",
      acadEyebrow: "Bootcamp",
      acadTitle: "Around the U.S.",
      acadDesc: "Final project from the TripleTen bootcamp.",
      badgeAcademic: "Academic",
      aroundBody:
        "Place-sharing app. React + Express API + MongoDB. JWT auth, profiles, likes and permissions. Deployed on Google Cloud with Nginx, PM2 and HTTPS.",
      around1: "REST API with Celebrate/Joi validation",
      around2: "JWT + bcrypt auth and protected routes",
      around3: "Deploy: Nginx, PM2, Let’s Encrypt",
      contactEyebrow: "Contact",
      contactTitle: "Contact",
      contactDesc: "Email, GitHub or Upwork.",
      emailLabel: "Email",
      upworkCta: "View profile",
    },
  };

  const storedLang = localStorage.getItem("portfolio-lang");
  const storedTheme = localStorage.getItem("portfolio-theme");
  let lang = storedLang === "en" || storedLang === "es" ? storedLang : "es";
  const theme =
    storedTheme === "light" || storedTheme === "dark"
      ? storedTheme
      : window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark";

  root.setAttribute("data-theme", theme);
  root.setAttribute("lang", lang);

  const langBtn = document.getElementById("lang-toggle");
  const themeBtn = document.getElementById("theme-toggle");
  const yearEl = document.getElementById("year");
  const nav = document.querySelector(".nav");
  const navToggle = document.querySelector(".nav-toggle");

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function applyCopy() {
    const dict = copy[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] != null) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && dict[key] != null) el.setAttribute("aria-label", dict[key]);
    });
    if (langBtn) langBtn.textContent = lang === "es" ? "EN" : "ES";
    document.title =
      lang === "es"
        ? "Yael Ramírez | Desarrollador Full Stack"
        : "Yael Ramírez | Full-Stack Developer";
  }

  applyCopy();

  langBtn?.addEventListener("click", () => {
    lang = lang === "es" ? "en" : "es";
    root.setAttribute("lang", lang);
    localStorage.setItem("portfolio-lang", lang);
    applyCopy();
  });

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  navToggle?.addEventListener("click", () => {
    const open = nav?.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      nav?.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
