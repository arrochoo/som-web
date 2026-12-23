// Navegación de una sola ventana: el menú cambia la sección visible sin recargar la página.
(function () {
  const secciones = Array.from(document.querySelectorAll("main > section.seccion"));
  const enlaces = Array.from(document.querySelectorAll(".menu a[data-seccion]"));
  const por_defecto = "inicio";

  // Versión actual y lista de novedades, a partir de datos.js
  document.querySelectorAll("[data-version]").forEach(el => { el.textContent = VERSION_ACTUAL; });
  const cont = document.getElementById("lista-novedades");
  if (cont) {
    NOVEDADES.forEach(n => {
      const art = document.createElement("article");
      art.className = "bloque";
      const h = document.createElement("h2");
      h.textContent = "Versión " + n.version + ": " + n.titulo;
      const ul = document.createElement("ul");
      ul.className = "lista-simple";
      n.cambios.forEach(c => {
        const li = document.createElement("li");
        li.textContent = c;
        ul.appendChild(li);
      });
      art.append(h, ul);
      cont.appendChild(art);
    });
  }

  function mostrar(id) {
    const destino = secciones.find(s => s.id === id) ? id : por_defecto;
    secciones.forEach(s => { s.hidden = s.id !== destino; });
    enlaces.forEach(a => {
      const activo = a.dataset.seccion === destino;
      a.classList.toggle("activo", activo);
      if (activo) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    window.scrollTo({ top: 0, behavior: "auto" });
    const h = document.querySelector("#" + destino + " h1");
    if (h) h.setAttribute("tabindex", "-1"), h.focus({ preventScroll: true });
  }

  function desdeHash() {
    // "#futuro/universidades" → sección "futuro"; la categoría la abre filtros.js
    const sec = location.hash.replace("#", "").split("/")[0];
    mostrar(sec || por_defecto);
  }

  window.addEventListener("hashchange", desdeHash);
  desdeHash();
})();

// Descargar: marca la opción que corresponde al dispositivo del visitante
(function () {
  const ua = navigator.userAgent || "";
  const plataforma = /Android/i.test(ua) ? "android" : /Windows/i.test(ua) ? "windows" : null;
  if (!plataforma) return;
  const opcion = document.querySelector('.opcion[data-plataforma="' + plataforma + '"]');
  if (!opcion) return;
  opcion.classList.add("actual");
  const etiqueta = opcion.querySelector(".tu-dispositivo");
  if (etiqueta) etiqueta.hidden = false;
})();

// Inicio: carrusel de capturas, cambia cada 3 segundos
(function () {
  const carrusel = document.querySelector(".carrusel");
  if (!carrusel) return;
  const capturas = carrusel.querySelectorAll(".captura");
  const puntos = carrusel.querySelectorAll(".punto");
  let actual = 0;
  let timer = null;
  const mostrar = (n) => {
    actual = (n + capturas.length) % capturas.length;
    capturas.forEach((c, i) => c.classList.toggle("activa", i === actual));
    puntos.forEach((p, i) => p.classList.toggle("activo", i === actual));
  };
  const iniciar = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(() => mostrar(actual + 1), 3000);
  };
  const parar = () => { clearInterval(timer); timer = null; };
  puntos.forEach((p, i) => p.addEventListener("click", () => { mostrar(i); parar(); iniciar(); }));
  carrusel.addEventListener("mouseenter", parar);
  carrusel.addEventListener("mouseleave", iniciar);
  iniciar();
})();
