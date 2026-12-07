// Fondo animado: líneas rectas, con puntos en las esquinas y pulsos eléctricos que las recorren.
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const cont = document.getElementById("fondo");
  if (!cont) return;
  const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PASO = 32;            // cuadrícula base en píxeles
  const COLOR = "#FF7A1A";

  function aleatorio(min, max) { return Math.random() * (max - min) + min; }
  function elegir(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // Recorrido de líneas rectas en horizontal y vertical, con puntos en cada cambio de dirección
  function trazar(svg, ancho, alto) {
    const cantidad = Math.round((ancho * alto) / 26000) + 12;
    for (let i = 0; i < cantidad; i++) {
      let x = Math.round(aleatorio(0, ancho) / PASO) * PASO;
      let y = Math.round(aleatorio(0, alto) / PASO) * PASO;
      let horizontal = Math.random() < 0.5;
      const puntos = [[x, y]];
      const tramos = Math.floor(aleatorio(3, 7));
      for (let t = 0; t < tramos; t++) {
        const largo = Math.round(aleatorio(2, 7)) * PASO;
        const signo = Math.random() < 0.5 ? -1 : 1;
        if (horizontal) x += signo * largo; else y += signo * largo;
        x = Math.min(Math.max(x, 0), ancho);
        y = Math.min(Math.max(y, 0), alto);
        puntos.push([x, y]);
        horizontal = !horizontal;
      }
      const d = "M " + puntos.map(p => p.join(" ")).join(" L ");

      // Línea base, tenue
      const base = document.createElementNS(NS, "path");
      base.setAttribute("d", d);
      base.setAttribute("class", "linea-base");
      svg.appendChild(base);

      // Pulso que viaja por la línea
      if (!reducir) {
        const pulso = document.createElementNS(NS, "path");
        pulso.setAttribute("d", d);
        pulso.setAttribute("pathLength", "100");
        pulso.setAttribute("class", "pulso");
        pulso.style.animationDuration = aleatorio(2.5, 6).toFixed(2) + "s";
        pulso.style.animationDelay = aleatorio(0, 8).toFixed(2) + "s";
        svg.appendChild(pulso);
      }

      // Puntos en los extremos
      puntos.forEach(([px, py], idx) => {
        if (idx !== 0 && idx !== puntos.length - 1 && Math.random() < 0.6) return;
        const c = document.createElementNS(NS, "circle");
        c.setAttribute("cx", px);
        c.setAttribute("cy", py);
        c.setAttribute("r", Math.random() < 0.2 ? 3 : 2);
        c.setAttribute("class", reducir ? "punto" : "punto parpadeo");
        if (!reducir) c.style.animationDelay = aleatorio(0, 4).toFixed(2) + "s";
        svg.appendChild(c);
      });
    }
  }

  function dibujar() {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    cont.innerHTML = "";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("width", ancho);
    svg.setAttribute("height", alto);
    svg.setAttribute("viewBox", "0 0 " + ancho + " " + alto);
    svg.setAttribute("preserveAspectRatio", "none");
    svg.style.color = COLOR;
    trazar(svg, ancho, alto);
    cont.appendChild(svg);
  }

  let temporizador = null;
  window.addEventListener("resize", () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(dibujar, 250);
  });
  dibujar();
})();
