AOS.init({ duration: 800, once: true, offset: 60 });

// Header scroll effect
const header = document.getElementById('site-header');
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 40);
  backTop.classList.toggle('show', y > 500);
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  mobileMenu.classList.toggle('hidden');
});
document.querySelectorAll('.mobile-link, #mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.add('hidden');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Back to top
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// FAQ accordion
document.querySelectorAll('.faq-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = btn.nextElementSibling;
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.faq-toggle').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.style.maxHeight = null;
    });
    if (!expanded) {
      btn.setAttribute('aria-expanded', 'true');
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
});

// Animated counters
const counters = document.querySelectorAll('.counter span[data-target]');
let countersStarted = false;
const startCounters = () => {
  if (countersStarted) return;
  countersStarted = true;
  counters.forEach(el => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const tick = () => {
      current += step;
      if (current >= target) { el.textContent = target; return; }
      el.textContent = current;
      requestAnimationFrame(tick);
    };
    tick();
  });
};
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) startCounters(); });
}, { threshold: 0.4 });
heroObserver.observe(document.getElementById('hero'));

// Footer year
//document.getElementById('year').textContent = new Date().getFullYear();


// =====================================================
// FORMULARIO DE CONTACTO -> WHATSAPP
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("contact-form");

    if (!formulario) {
        console.error("No se encontró el formulario #contact-form");
        return;
    }

    const mensajeExito = document.getElementById("form-success");
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formulario.addEventListener("submit", function (event) {

        // Evita que la página se recargue
        event.preventDefault();

        // Validación nativa del navegador (aprovecha los "required" del HTML)
        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        // Obtener los campos directamente del formulario
        const nombre = formulario.elements["nombre"].value.trim();
        const telefono = formulario.elements["telefono"].value.trim();
        const correo = formulario.elements["correo"].value.trim();
        const mensaje = formulario.elements["mensaje"].value.trim();

        // Validación extra: todos los campos con contenido real (no solo espacios)
        if (!nombre || !telefono || !correo || !mensaje) {
            alert("Por favor completa todos los campos.");
            return;
        }

        // Validación de formato de correo
        if (!regexCorreo.test(correo)) {
            alert("Por favor ingresa un correo electrónico válido.");
            return;
        }

        // Validación básica de teléfono (al menos 7 dígitos)
        const telefonoLimpio = telefono.replace(/\D/g, "");
        if (telefonoLimpio.length < 7) {
            alert("Por favor ingresa un número de teléfono válido.");
            return;
        }

        console.log("Datos del formulario:", {
            nombre,
            telefono,
            correo,
            mensaje
        });

        // =====================================================
        // WHATSAPP DE KONEXA TECH
        // =====================================================

        const numeroWhatsApp = "529995872664";

        // =====================================================
        // MENSAJE
        // =====================================================

        const texto =
`NUEVO CONTACTO - KONEXA TECH

Nombre: ${nombre}
Telefono: ${telefono}
Correo: ${correo}

Mensaje:
${mensaje}

--------------------------------
Solicitud enviada desde el sitio web de Konexa Tech.`;

        // Convertir mensaje para URL
        const mensajeCodificado = encodeURIComponent(texto);

        // Crear enlace
        const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;

        console.log("WhatsApp:", urlWhatsApp);

        // Abrir WhatsApp en una pestaña nueva
        window.open(urlWhatsApp, "_blank");

        // Mostrar mensaje de éxito
        if (mensajeExito) {
            mensajeExito.classList.remove("hidden");

            // Ocultar el mensaje después de 6 segundos
            setTimeout(() => {
                mensajeExito.classList.add("hidden");
            }, 6000);
        }

        // Limpiar formulario
        formulario.reset();
    });

});
