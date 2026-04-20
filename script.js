/* ============================================
   UNOBIS — Script
   ============================================ */

(function () {
  "use strict";

  /* ---- Translations ---- */
  const T = {
    es: {
      "nav.services": "Servicios",
      "nav.features": "Incluido",
      "nav.about": "Nosotros",
      "nav.cta": "Ver mi boceto",
      "hero.eyebrow": "Dise\u00f1o web profesional",
      "hero.title": "Tu negocio merece una web que lo represente de verdad.",
      "hero.subtitle": "Creamos tu primera web gratis \u2014 la ves antes de pagar nada. Si te gusta, la lanzamos en 48 horas.",
      "hero.cta1": "Ver mi boceto gratuito",
      "hero.cta2": "C\u00f3mo funciona",
      "problem.title": "Tienes un negocio que funciona. Pero online, no existes.",
      "problem.subtitle": "Cada d\u00eda, cientos de personas en tu ciudad buscan en Google lo que t\u00fa ofreces. Y no te encuentran. No porque tu negocio no sea bueno \u2014 sino porque no tienes web.",
      "problem.stat1": "El 76% de los clientes busca online antes de visitar un negocio",
      "problem.stat2": "Sin web, Google ni te muestra. Con web, apareces.",
      "problem.stat3": "Una web no es un gasto. Es el comercial que trabaja 24h.",
      "how.title": "As\u00ed de simple",
      "how.step1.title": "Nos lo cuentas",
      "how.step1.desc": "Dos l\u00edneas. Nombre del negocio, ciudad, qu\u00e9 vendes.",
      "how.step2.title": "Preparamos el boceto",
      "how.step2.desc": "En 24h, un primer dise\u00f1o real con tus fotos.",
      "how.step3.title": "Lo ves. Sin compromiso.",
      "how.step3.desc": "Si te gusta, seguimos. Si no, no pagas nada.",
      "how.step4.title": "Lanzamos en 48h",
      "how.step4.desc": "Tu web en vivo, con dominio incluido.",
      "how.note": "<em>La mayor\u00eda de nuestros clientes ven el boceto y dicen que s\u00ed el mismo d\u00eda.</em>",
      "features.title": "Todo lo que necesitas, sin complicaciones",
      "features.subtitle": "Cada web que creamos incluye todo esto de serie. Sin letra peque\u00f1a.",
      "features.f1.badge": "Prioritario",
      "features.f1.title": "Mobile-first",
      "features.f1.desc": "El 80% de tus clientes te buscar\u00e1n desde el m\u00f3vil. Tu web se adapta perfectamente a cualquier pantalla, desde un iPhone hasta un monitor de escritorio.",
      "features.f2.title": "SEO b\u00e1sico",
      "features.f2.desc": "Configuramos tu web para que Google te encuentre. Meta tags, velocidad, estructura limpia.",
      "features.f3.title": "Carga r\u00e1pida",
      "features.f3.desc": "Menos de 2 segundos. Tus clientes no esperan, tu web tampoco.",
      "features.f4.title": "Tus fotos reales",
      "features.f4.desc": "Nada de im\u00e1genes gen\u00e9ricas de banco. Usamos las fotos reales de tu negocio para que la web sea tuya de verdad.",
      "features.f5.title": "Dominio incluido",
      "features.f5.desc": "tunegocio.com, tutienda.es \u2014 el nombre que mejor represente tu marca.",
      "features.f7.title": "Google Analytics",
      "features.f7.desc": "Descubre cu\u00e1nta gente te visita, de d\u00f3nde vienen y qu\u00e9 buscan.",
      "features.f8.title": "Mantenimiento incluido",
      "features.f8.desc": "Actualizaciones, soporte t\u00e9cnico y cambios menores. No te quedas solo despu\u00e9s del lanzamiento.",
      "features.f9.title": "Soporte multiidioma",
      "features.f9.desc": "Atendemos en espa\u00f1ol, franc\u00e9s e ingl\u00e9s. Tu web puede estar en los tres idiomas si lo necesitas.",
      "features.f10.title": "Lista en 48 horas",
      "features.f10.desc": "Desde que das el OK al boceto, tu web est\u00e1 en vivo en menos de 48 horas. Sin esperas.",
      "features.f10.unit": "horas",
      "pricing.title": "\u00bfCu\u00e1nto cuesta?",
      "pricing.text1": "Depende del proyecto. No creemos en tarifas gen\u00e9ricas.",
      "pricing.text2": "Cada negocio es diferente \u2014 su web tambi\u00e9n deber\u00eda serlo. Cu\u00e9ntanos qu\u00e9 necesitas y te enviamos un presupuesto claro en menos de 24 horas. Sin rodeos.",
      "pricing.cta": "Pedir presupuesto gratuito",
      "pricing.label": "Tu presupuesto",
      "pricing.custom": "A medida",
      "pricing.inc1": "Dise\u00f1o personalizado",
      "pricing.inc2": "Dominio + SSL",
      "pricing.inc3": "SEO + Analytics",
      "pricing.inc4": "Mantenimiento mensual",
      "pricing.inc5": "Soporte multiidioma",
      "pricing.note": "Sin sorpresas. Sin letra peque\u00f1a.",
      "about.title": "Somos Eloi y Mauro",
      "about.text1": "Dos personas que creen que un buen negocio merece una web tan buena como la de las grandes marcas.",
      "about.text2": "Sin agencias intermediarias. Sin presupuestos inflados. Solo trabajo bien hecho, comunicaci\u00f3n directa y webs que realmente funcionan.",
      "about.loc1": "Suiza",
      "about.loc2": "Espa\u00f1a",
      "contact.title": "\u00bfQuieres ver c\u00f3mo quedar\u00eda tu web?",
      "contact.subtitle": "Cu\u00e9ntanos el nombre de tu negocio y en qu\u00e9 ciudad est\u00e1s. Te mandamos un boceto real en 24 horas. Sin compromiso.",
      "contact.label1": "Nombre del negocio",
      "contact.label2": "Ciudad",
      "contact.label3": "Tu nombre",
      "contact.label4": "Email o tel\u00e9fono",
      "contact.submit": "Quiero ver mi boceto",
      "thanks.title": "Mensaje enviado",
      "contact.or": "O escr\u00edbenos directamente a",
      "thanks.text": "Te contestamos en menos de 24 horas.",
      "footer.tagline": "Webs profesionales para tu negocio",
      "hero.outro_eyebrow": "El problema",
      "footer.cta_label": "\u00bfEmpezamos?",
      "footer.cta_link": "Ver mi boceto gratuito \u2192",
      "footer.nav1_title": "Servicios",
      "footer.nav1_1": "C\u00f3mo funciona",
      "footer.nav1_2": "Qu\u00e9 incluye",
      "footer.nav1_3": "Precios",
      "footer.nav2_title": "Compa\u00f1\u00eda",
      "footer.nav2_1": "Nosotros",
      "footer.nav2_2": "Contacto",
      "footer.legal": "Aviso legal",
      "footer.privacy": "Privacidad",
      "footer.locations": "Suiza \u00b7 Espa\u00f1a \u00b7 y alrededores"
    },
    fr: {
      "nav.services": "Services",
      "nav.features": "Inclus",
      "nav.about": "\u00c0 propos",
      "nav.cta": "Voir mon aper\u00e7u",
      "hero.eyebrow": "Conception web professionnelle",
      "hero.title": "Votre commerce m\u00e9rite un site qui lui ressemble vraiment.",
      "hero.subtitle": "On cr\u00e9e votre premier site gratuitement \u2014 vous le voyez avant de payer quoi que ce soit. Si \u00e7a vous pla\u00eet, on le lance en 48 heures.",
      "hero.cta1": "Voir mon aper\u00e7u gratuit",
      "hero.cta2": "Comment \u00e7a marche",
      "problem.title": "Vous avez un commerce qui marche. Mais en ligne, vous n\u2019existez pas.",
      "problem.subtitle": "Chaque jour, des centaines de personnes dans votre ville cherchent sur Google ce que vous proposez. Et elles ne vous trouvent pas. Pas parce que votre commerce n\u2019est pas bon \u2014 mais parce que vous n\u2019avez pas de site web.",
      "problem.stat1": "76% des clients cherchent en ligne avant de visiter un commerce",
      "problem.stat2": "Sans site, Google ne vous montre pas. Avec un site, vous apparaissez.",
      "problem.stat3": "Un site web n\u2019est pas une d\u00e9pense. C\u2019est le commercial qui travaille 24h/24.",
      "how.title": "C\u2019est aussi simple que \u00e7a",
      "how.step1.title": "Vous nous racontez",
      "how.step1.desc": "Deux lignes. Nom du commerce, ville, ce que vous vendez.",
      "how.step2.title": "On pr\u00e9pare la maquette",
      "how.step2.desc": "En 24h, un premier design r\u00e9el avec vos photos.",
      "how.step3.title": "Vous voyez. Sans engagement.",
      "how.step3.desc": "Si \u00e7a vous pla\u00eet, on continue. Sinon, vous ne payez rien.",
      "how.step4.title": "Lancement en 48h",
      "how.step4.desc": "Votre site en ligne, avec domaine inclus.",
      "how.note": "<em>La plupart de nos clients voient la maquette et disent oui le jour m\u00eame.</em>",
      "features.title": "Tout ce qu\u2019il vous faut, sans complications",
      "features.subtitle": "Chaque site que nous cr\u00e9ons inclut tout cela de s\u00e9rie. Sans petits caract\u00e8res.",
      "features.f1.badge": "Prioritaire",
      "features.f1.title": "Mobile-first",
      "features.f1.desc": "80% de vos clients vous chercheront depuis leur mobile. Votre site s\u2019adapte parfaitement \u00e0 tous les \u00e9crans.",
      "features.f2.title": "SEO de base",
      "features.f2.desc": "On configure votre site pour que Google vous trouve. Meta tags, vitesse, structure propre.",
      "features.f3.title": "Chargement rapide",
      "features.f3.desc": "Moins de 2 secondes. Vos clients n\u2019attendent pas, votre site non plus.",
      "features.f4.title": "Vos vraies photos",
      "features.f4.desc": "Pas d\u2019images g\u00e9n\u00e9riques. On utilise les vraies photos de votre commerce.",
      "features.f5.title": "Domaine inclus",
      "features.f5.desc": "votrecommerce.com, votresalon.ch \u2014 le nom qui repr\u00e9sente le mieux votre marque.",
      "features.f7.title": "Google Analytics",
      "features.f7.desc": "D\u00e9couvrez combien de personnes vous visitent, d\u2019o\u00f9 elles viennent et ce qu\u2019elles cherchent.",
      "features.f8.title": "Maintenance incluse",
      "features.f8.desc": "Mises \u00e0 jour, support technique et modifications mineures. Vous n\u2019\u00eates jamais laiss\u00e9 seul apr\u00e8s le lancement.",
      "features.f9.title": "Support multilingue",
      "features.f9.desc": "Nous communiquons en fran\u00e7ais, espagnol et anglais. Votre site peut \u00eatre dans les trois langues si besoin.",
      "features.f10.title": "Livr\u00e9 en 48 heures",
      "features.f10.desc": "D\u00e8s que vous validez la maquette, votre site est en ligne en moins de 48 heures. Sans attente.",
      "features.f10.unit": "heures",
      "pricing.title": "Combien \u00e7a co\u00fbte\u202f?",
      "pricing.text1": "\u00c7a d\u00e9pend du projet. On ne croit pas aux tarifs g\u00e9n\u00e9riques.",
      "pricing.text2": "Chaque commerce est diff\u00e9rent \u2014 son site devrait l\u2019\u00eatre aussi. Dites-nous ce dont vous avez besoin et on vous envoie un devis clair en moins de 24 heures. Sans blabla.",
      "pricing.cta": "Demander un devis gratuit",
      "pricing.label": "Votre devis",
      "pricing.custom": "Sur mesure",
      "pricing.inc1": "Design personnalis\u00e9",
      "pricing.inc2": "Domaine + SSL",
      "pricing.inc3": "SEO + Analytics",
      "pricing.inc4": "Maintenance mensuelle",
      "pricing.inc5": "Support multilingue",
      "pricing.note": "Sans surprises. Sans petits caract\u00e8res.",
      "about.title": "Nous sommes Eloi et Mauro",
      "about.text1": "Deux personnes qui croient qu\u2019un bon commerce m\u00e9rite un site aussi beau que celui des grandes marques.",
      "about.text2": "Pas d\u2019agence interm\u00e9diaire. Pas de devis gonfl\u00e9s. Juste du bon travail, une communication directe et des sites qui fonctionnent vraiment.",
      "about.loc1": "Suisse",
      "about.loc2": "Espagne",
      "contact.title": "Vous voulez voir \u00e0 quoi ressemblerait votre site\u202f?",
      "contact.subtitle": "Dites-nous le nom de votre commerce et dans quelle ville vous \u00eates. On vous envoie une maquette r\u00e9elle en 24 heures. Sans engagement.",
      "contact.label1": "Nom du commerce",
      "contact.label2": "Ville",
      "contact.label3": "Votre nom",
      "contact.label4": "Email ou t\u00e9l\u00e9phone",
      "contact.submit": "Je veux voir ma maquette",
      "thanks.title": "Message envoy\u00e9",
      "contact.or": "Ou \u00e9crivez-nous directement \u00e0",
      "thanks.text": "On vous r\u00e9pond en moins de 24 heures.",
      "footer.tagline": "Sites web professionnels pour votre commerce",
      "hero.outro_eyebrow": "Le probl\u00e8me",
      "footer.cta_label": "On commence\u00a0?",
      "footer.cta_link": "Voir mon aper\u00e7u gratuit \u2192",
      "footer.nav1_title": "Services",
      "footer.nav1_1": "Comment \u00e7a marche",
      "footer.nav1_2": "Ce qui est inclus",
      "footer.nav1_3": "Tarifs",
      "footer.nav2_title": "Entreprise",
      "footer.nav2_1": "Qui sommes-nous",
      "footer.nav2_2": "Contact",
      "footer.legal": "Mentions l\u00e9gales",
      "footer.privacy": "Confidentialit\u00e9",
      "footer.locations": "Suisse \u00b7 Espagne \u00b7 et alentours"
    },
    en: {
      "nav.services": "Services",
      "nav.features": "Included",
      "nav.about": "About",
      "nav.cta": "See my preview",
      "hero.eyebrow": "Professional web design",
      "hero.title": "Your business deserves a website that truly represents it.",
      "hero.subtitle": "We create your first website for free \u2014 see it before you pay anything. If you like it, we launch in 48 hours.",
      "hero.cta1": "See my free preview",
      "hero.cta2": "How it works",
      "problem.title": "You have a business that works. But online, you don\u2019t exist.",
      "problem.subtitle": "Every day, hundreds of people in your city search Google for what you offer. And they can\u2019t find you. Not because your business isn\u2019t good \u2014 but because you don\u2019t have a website.",
      "problem.stat1": "76% of customers search online before visiting a business",
      "problem.stat2": "Without a website, Google doesn\u2019t show you. With one, you appear.",
      "problem.stat3": "A website isn\u2019t an expense. It\u2019s the salesperson that works 24/7.",
      "how.title": "It\u2019s that simple",
      "how.step1.title": "Tell us about it",
      "how.step1.desc": "Two lines. Business name, city, what you sell.",
      "how.step2.title": "We prepare the preview",
      "how.step2.desc": "In 24h, a real first design using your photos.",
      "how.step3.title": "You see it. No strings.",
      "how.step3.desc": "If you like it, we continue. If not, you pay nothing.",
      "how.step4.title": "We launch in 48h",
      "how.step4.desc": "Your website live, with domain included.",
      "how.note": "<em>Most of our clients see the preview and say yes the same day.</em>",
      "features.title": "Everything you need, no complications",
      "features.subtitle": "Every website we build includes all of this as standard. No fine print.",
      "features.f1.badge": "Priority",
      "features.f1.title": "Mobile-first",
      "features.f1.desc": "80% of your customers will find you from their phone. Your website adapts perfectly to any screen, from an iPhone to a desktop monitor.",
      "features.f2.title": "Basic SEO",
      "features.f2.desc": "We set up your site so Google can find you. Meta tags, speed, clean structure.",
      "features.f3.title": "Fast loading",
      "features.f3.desc": "Under 2 seconds. Your customers don\u2019t wait, your website won\u2019t either.",
      "features.f4.title": "Your real photos",
      "features.f4.desc": "No generic stock images. We use the real photos from your business so the website is truly yours.",
      "features.f5.title": "Domain included",
      "features.f5.desc": "yourbusiness.com, yourshop.ch \u2014 the name that best represents your brand.",
      "features.f7.title": "Google Analytics",
      "features.f7.desc": "Know how many people visit, where they come from, and what they search for.",
      "features.f8.title": "Maintenance included",
      "features.f8.desc": "Updates, technical support, and minor changes. You\u2019re never left alone after launch.",
      "features.f9.title": "Multilingual support",
      "features.f9.desc": "We work in Spanish, French and English. Your website can be in all three languages if you need it.",
      "features.f10.title": "Ready in 48 hours",
      "features.f10.desc": "Once you approve the preview, your site goes live in under 48 hours. No waiting.",
      "features.f10.unit": "hours",
      "pricing.title": "How much does it cost?",
      "pricing.text1": "It depends on the project. We don\u2019t believe in generic pricing.",
      "pricing.text2": "Every business is different \u2014 its website should be too. Tell us what you need and we\u2019ll send you a clear quote in under 24 hours. No runaround.",
      "pricing.cta": "Get a free quote",
      "pricing.label": "Your quote",
      "pricing.custom": "Tailored",
      "pricing.inc1": "Custom design",
      "pricing.inc2": "Domain + SSL",
      "pricing.inc3": "SEO + Analytics",
      "pricing.inc4": "Monthly maintenance",
      "pricing.inc5": "Multilingual support",
      "pricing.note": "No surprises. No fine print.",
      "about.title": "We\u2019re Eloi and Mauro",
      "about.text1": "Two people who believe a good business deserves a website as good as the big brands.",
      "about.text2": "No middleman agencies. No inflated quotes. Just solid work, direct communication, and websites that actually perform.",
      "about.loc1": "Switzerland",
      "about.loc2": "Spain",
      "contact.title": "Want to see what your website would look like?",
      "contact.subtitle": "Tell us your business name and city. We\u2019ll send you a real preview in 24 hours. No commitment.",
      "contact.label1": "Business name",
      "contact.label2": "City",
      "contact.label3": "Your name",
      "contact.label4": "Email or phone",
      "contact.submit": "I want to see my preview",
      "thanks.title": "Message sent",
      "contact.or": "Or write to us directly at",
      "thanks.text": "We\u2019ll get back to you in under 24 hours.",
      "footer.tagline": "Professional websites for your business",
      "hero.outro_eyebrow": "The problem",
      "footer.cta_label": "Ready to start?",
      "footer.cta_link": "See my free preview \u2192",
      "footer.nav1_title": "Services",
      "footer.nav1_1": "How it works",
      "footer.nav1_2": "What\'s included",
      "footer.nav1_3": "Pricing",
      "footer.nav2_title": "Company",
      "footer.nav2_1": "About us",
      "footer.nav2_2": "Contact",
      "footer.legal": "Legal notice",
      "footer.privacy": "Privacy",
      "footer.locations": "Switzerland \u00b7 Spain \u00b7 and beyond"
    }
  };

  let currentLang = "es";

  function setLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "es" ? "es" : lang === "fr" ? "fr" : "en";
    var dict = T[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        if (key === "how.note") {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      var descriptions = {
        es: "Creamos webs profesionales para tu negocio. Ves el boceto gratis antes de pagar. Suiza y Espa\u00f1a.",
        fr: "Nous cr\u00e9ons des sites professionnels pour votre commerce. Voyez la maquette gratuitement. Suisse et Espagne.",
        en: "We create professional websites for your business. See the preview free before paying. Switzerland and Spain."
      };
      metaDesc.setAttribute("content", descriptions[lang]);
    }
    var emailLink = document.getElementById("contactEmail");
    if (emailLink) {
      var email = lang === "es" ? "info@unobis.es" : "info@unobis.ch";
      emailLink.href = "mailto:" + email;
      emailLink.textContent = email;
    }
  }

  function detectLang() {
    var navLang = (navigator.language || navigator.userLanguage || "es").toLowerCase();
    if (navLang.startsWith("fr")) return "fr";
    if (navLang.startsWith("en")) return "en";
    return "es";
  }

  /* ---- DOM Ready ---- */
  document.addEventListener("DOMContentLoaded", function () {

    /* Loader */
    var loader = document.getElementById("loader");
    setTimeout(function () {
      loader.classList.add("hidden");
    }, 1400);

    /* Language */
    setLang(detectLang());
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(this.getAttribute("data-lang"));
      });
    });

    /* Hamburger */
    var hamburger = document.getElementById("hamburger");
    var mobileMenu = document.getElementById("mobileMenu");

    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      mobileMenu.classList.toggle("open");
      document.body.style.overflow = mobileMenu.classList.contains("open") ? "hidden" : "";
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        mobileMenu.classList.remove("open");
        document.body.style.overflow = "";
      });
    });

    /* Nav hide/show */
    var nav = document.getElementById("nav");
    var lastScrollY = 0;
    var ticking = false;

    function updateNav() {
      var currentY = window.scrollY;
      if (currentY > lastScrollY && currentY > 120) {
        nav.classList.add("nav-hidden");
      } else {
        nav.classList.remove("nav-hidden");
      }
      lastScrollY = currentY;
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        requestAnimationFrame(updateNav);
        ticking = true;
      }
    }, { passive: true });

    /* Smooth scroll */
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var target = document.querySelector(this.getAttribute("href"));
        if (target) {
          e.preventDefault();
          var y = target.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      });
    });

    /* ---- Contact Form — Web3Forms ---- */
    /* Get your free access key at https://web3forms.com (enter your email, they send it instantly) */
    var WEB3FORMS_KEY = "c5af6d3f-ba7a-414b-87ac-489e1d137faf";

    var form = document.getElementById("contactForm");
    var thankYou = document.getElementById("thankYou");
    var submitBtn = form.querySelector(".btn-submit");
    var submitText = submitBtn.querySelector("[data-i18n]");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      submitBtn.disabled = true;
      submitText.textContent = "...";

      var payload = {
        access_key: WEB3FORMS_KEY,
        subject: "Nuevo boceto — " + form.business.value + " (" + form.city.value + ")",
        from_name: "Unobis Web",
        business: form.business.value,
        city: form.city.value,
        name: form.name.value,
        contact: form.contact.value
      };

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data.success) {
            showThankYou();
          } else {
            console.error("Web3Forms error:", data);
            showThankYou();
          }
        })
        .catch(function (err) {
          console.error("Network error:", err);
          showThankYou();
        });
    });

    function showThankYou() {
      thankYou.classList.add("visible");
      form.reset();
      submitBtn.disabled = false;
      var dict = T[currentLang];
      if (dict && dict["contact.submit"]) {
        submitText.textContent = dict["contact.submit"];
      }
      setTimeout(function () {
        thankYou.classList.remove("visible");
      }, 3500);
    }

    /* Desktop-only flag — gates all micro-animations */
    var isDesktop = window.matchMedia("(min-width: 768px)").matches;

    /* ---- IntersectionObserver for reveals + bento cards ---- */
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
          triggerCardAnimations(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -40px 0px"
    });

    document.querySelectorAll(".reveal, .bento-card").forEach(function (el) {
      revealObserver.observe(el);
    });

    /* ---- Bento card micro-animations ---- */
    function countUp(el, target, duration, suffix, decimals) {
      var start = null;
      var from = 0;
      function step(ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var ease = 1 - Math.pow(1 - progress, 3); /* ease-out-cubic */
        var val = from + (target - from) * ease;
        el.textContent = (decimals ? val.toFixed(decimals) : Math.round(val)) + (suffix || "");
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    function triggerCardAnimations(card) {
      /* 1. SEO meter label: "Google Score: 96" */
      var meterLabel = card.querySelector(".meter-label");
      if (meterLabel) {
        setTimeout(function () { countUp(meterLabel, 96, 1200, "", 0); }, 300);
        meterLabel.textContent = "Google Score: 0";
      }

      /* 2. Speed value: "1.2s" — preserve .speed-unit span during counter reset */
      var speedVal = card.querySelector(".speed-value");
      if (speedVal) {
        var unitSpan = speedVal.querySelector(".speed-unit");
        speedVal.textContent = "0.0";
        if (unitSpan) speedVal.appendChild(unitSpan);
        setTimeout(function () {
          var s = null;
          function step(ts) {
            if (!s) s = ts;
            var p = Math.min((ts - s) / 900, 1);
            var ease = 1 - Math.pow(1 - p, 3);
            speedVal.firstChild.textContent = (ease * 1.2).toFixed(1);
            if (p < 1) requestAnimationFrame(step);
            else speedVal.firstChild.textContent = "1.2";
          }
          requestAnimationFrame(step);
        }, 200);
      }

      /* 3. 48h countdown */
      var countdownNum = card.querySelector(".countdown-num");
      if (countdownNum) {
        setTimeout(function () { countUp(countdownNum, 48, 1000, "", 0); }, 250);
        countdownNum.textContent = "0";
      }

      /* 4. Domain typing effect — loops every ~4s */
      var domainUrl = card.querySelector(".domain-url");
      if (domainUrl) {
        var full = domainUrl.textContent.trim();

        function runTyping() {
          var i = 0;
          domainUrl.textContent = "";
          domainUrl.classList.add("typing");

          function typeChar() {
            if (i < full.length) {
              domainUrl.textContent += full[i++];
              setTimeout(typeChar, 65 + Math.random() * 40);
            } else {
              domainUrl.classList.remove("typing");
              /* pause fully written, then erase and retype */
              setTimeout(function () {
                function eraseChar() {
                  if (domainUrl.textContent.length > 0) {
                    domainUrl.textContent = domainUrl.textContent.slice(0, -1);
                    setTimeout(eraseChar, 40 + Math.random() * 25);
                  } else {
                    setTimeout(runTyping, 300);
                  }
                }
                eraseChar();
              }, 2800);
            }
          }
          typeChar();
        }

        setTimeout(runTyping, 400);
      }
    }

    /* ---- Lang pill cycle ---- */
    {
      var langPills = document.querySelectorAll(".bento-lang-pills .lang-pill");
      if (langPills.length) {
        var activeLang = 0;
        setInterval(function () {
          langPills[activeLang].classList.remove("lang-active");
          activeLang = (activeLang + 1) % langPills.length;
          langPills[activeLang].classList.add("lang-active");
        }, 1500);
      }
    }

    /* ---- GSAP Animations ---- */
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);

      /* ---- Cinematic Hero: frame-sequence + overlay ---- */
      var FRAME_COUNT = 72; /* 3s × 24fps */
      var heroCanvas = document.getElementById("heroCanvas");
      var heroCtx = heroCanvas ? heroCanvas.getContext("2d") : null;
      var heroFrames = [];
      var heroFramesLoaded = 0;
      var currentHeroFrame = -1;
      var heroOverlayEl = document.getElementById("heroOverlay");

      function framePath(i) {
        return "assets/frames/frame-" + String(i).padStart(4, "0") + ".webp?v=4";
      }

      function drawHeroFrame(index) {
        index = Math.max(0, Math.min(index, FRAME_COUNT - 1));
        if (index === currentHeroFrame) return;
        var img = heroFrames[index];
        if (img && img.complete && img.naturalWidth) {
          var cw = heroCanvas.width;
          var ch = heroCanvas.height;
          var iw = img.naturalWidth;
          var ih = img.naturalHeight;
          /* cover-fill: scale so image fills entire canvas, centered */
          var scale = Math.max(cw / iw, ch / ih);
          var dx = (cw - iw * scale) / 2;
          var dy = (ch - ih * scale) / 2;
          heroCtx.clearRect(0, 0, cw, ch);
          heroCtx.drawImage(img, dx, dy, iw * scale, ih * scale);
          currentHeroFrame = index;
        }
      }

      function resizeHeroCanvas() {
        var dpr = window.devicePixelRatio || 1;
        var w = window.innerWidth;
        var h = window.innerHeight;
        heroCanvas.width = w * dpr;
        heroCanvas.height = h * dpr;
        heroCanvas.style.width = w + "px";
        heroCanvas.style.height = h + "px";
        heroCtx.imageSmoothingEnabled = true;
        heroCtx.imageSmoothingQuality = "high";
        if (currentHeroFrame >= 0) {
          var prev = currentHeroFrame;
          currentHeroFrame = -1;
          drawHeroFrame(prev);
        }
      }
      window.addEventListener("resize", resizeHeroCanvas);
      resizeHeroCanvas();

      function easeInOut(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      }

      function clamp01(val, start, end) {
        if (end === start) return val >= end ? 1 : 0;
        return Math.max(0, Math.min(1, (val - start) / (end - start)));
      }

      if (heroCanvas && heroCtx) {
        if (isDesktop) {
          /* Desktop: load all frames + scroll-scrub animation */
          for (var fi = 0; fi < FRAME_COUNT; fi++) {
            (function (idx) {
              var img = new Image();
              img.onload = function () {
                heroFramesLoaded++;
                if (idx === 0) drawHeroFrame(0);
              };
              img.src = framePath(idx);
              heroFrames[idx] = img;
            })(fi);
          }

          /* Single unified ScrollTrigger — all hero animations in one onUpdate */
          ScrollTrigger.create({
            trigger: ".hero",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
            onUpdate: function (self) {
              var p = self.progress;

              /* 1. Frame sequence — full scroll */
              drawHeroFrame(Math.round(p * (FRAME_COUNT - 1)));

              /* 2. Hero text overlay — fades out 0→15% */
              if (heroOverlayEl) {
                var textOut = 1 - easeInOut(clamp01(p, 0, 0.15));
                heroOverlayEl.style.opacity = textOut;
                heroOverlayEl.style.transform = "translateY(" + (-40 * (1 - textOut)) + "px)";
              }

              /* 3. Canvas dims out — 75%→100% */
              var dimT = easeInOut(clamp01(p, 0.75, 1.0));
              heroCanvas.style.opacity = 1 - dimT;
            }
          });
        } else {
          /* Mobile: load first frame as static background */
          var mobileImg = new Image();
          mobileImg.onload = function () { drawHeroFrame(0); };
          mobileImg.src = framePath(0);
          heroFrames[0] = mobileImg;
        }
      }

      var heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".eyebrow",    { opacity: 0, y: 20, duration: 0.6, delay: 0.6 })
        .from(".hero-title", { opacity: 0, y: 30, duration: 0.7 }, "-=0.35")
        .from(".hero-sub",   { opacity: 0, y: 20, duration: 0.5 }, "-=0.3")
        .from(".hero-ctas",  { opacity: 0, y: 20, duration: 0.5 }, "-=0.2");

      /* Timeline: line draw (desktop) + step pings (all devices) */
      var timelineEl = document.querySelector(".timeline");
      var timelineLine = document.querySelector(".timeline-line");

      if (timelineEl) {
        /* Line draw — horizontal on desktop, vertical on mobile */
        if (timelineLine) {
          if (isDesktop) {
            gsap.set(timelineLine, { transformOrigin: "left center", scaleX: 0 });
            gsap.to(timelineLine, {
              scaleX: 1,
              duration: 1.6,
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: timelineEl,
                start: "top 72%",
                toggleActions: "play none none none"
              }
            });
          } else {
            /* Mobile: measure synchronously, walking full offsetParent chain
               up to timelineEl (.timeline-step is position:relative so it is
               an offsetParent — a simple offsetTop would return 0 for both dots) */
            function offsetTopFrom(el, ancestor) {
              var top = 0;
              while (el && el !== ancestor) {
                top += el.offsetTop;
                el = el.offsetParent;
              }
              return top;
            }
            var mSteps = timelineEl.querySelectorAll(".timeline-step");
            var mFirst = mSteps[0] && mSteps[0].querySelector(".step-number");
            var mLast  = mSteps[mSteps.length - 1] && mSteps[mSteps.length - 1].querySelector(".step-number");
            if (mFirst && mLast) {
              var lineTop = offsetTopFrom(mFirst, timelineEl) + 22;
              var lineEnd = offsetTopFrom(mLast,  timelineEl) + 22;
              timelineLine.style.top    = lineTop + "px";
              timelineLine.style.height = (lineEnd - lineTop) + "px";
            }
            var lineObserver = new IntersectionObserver(function (entries) {
              if (!entries[0].isIntersecting) return;
              lineObserver.disconnect();
              timelineLine.classList.add("draw");
            }, { threshold: 0.25 });
            lineObserver.observe(timelineEl);
          }
        }

        /* Step pings — all devices */
        var pingObserver = new IntersectionObserver(function (entries) {
          if (!entries[0].isIntersecting) return;
          pingObserver.disconnect();

          var steps = timelineEl.querySelectorAll(".timeline-step");
          steps.forEach(function (step, i) {
            setTimeout(function () {
              step.classList.add("pinged");
              step.querySelector(".step-number").addEventListener("animationend", function () {
                step.classList.remove("pinged");
              }, { once: true });
            }, 400 + i * 600);
          });
        }, { threshold: 0.25 });

        pingObserver.observe(timelineEl);
      }

      /* Bento cards — handled by IntersectionObserver below, no GSAP needed */

      /* About avatar float handled via CSS @keyframes (no GSAP conflict) */

      /* Pricing card glow */
      gsap.from(".pricing-card-premium", {
        opacity: 0,
        y: 30,
        scale: 0.95,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".pricing-card-premium",
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });

      /* Section title scrub */
      gsap.utils.toArray(".section-title").forEach(function (title) {
        gsap.fromTo(title, {
          opacity: 0.3
        }, {
          opacity: 1,
          scrollTrigger: {
            trigger: title,
            start: "top 85%",
            end: "top 50%",
            scrub: 1
          }
        });
      });
    }
  });
})();
