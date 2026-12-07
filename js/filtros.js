// Arma las categorías desplegables, las tarjetas y el filtro de zona a partir de datos.js
(function () {
  const estado = { zona: null };

  const contZonas = document.getElementById("filtro-zonas");
  const contCategorias = document.getElementById("categorias");
  const vacio = document.getElementById("vacio");

  function boton(texto, activo, onClick) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = texto;
    b.className = "boton" + (activo ? " activo" : "");
    b.setAttribute("aria-pressed", String(activo));
    b.addEventListener("click", onClick);
    return b;
  }

  function dibujarZonas() {
    contZonas.innerHTML = "";
    contZonas.appendChild(boton("Todas", estado.zona === null, () => {
      estado.zona = null; actualizar();
    }));
    ZONAS.forEach(z => {
      contZonas.appendChild(boton(z.nombre, estado.zona === z.id, () => {
        estado.zona = z.id; actualizar();
      }));
    });
  }

  // Si el recurso está verificado, la tarjeta entera es un link.
  // Si no, es un bloque sin link con el aviso de pendiente.
  function tarjeta(r) {
    const zona = ZONAS.find(z => z.id === r.zona);
    const verificado = r.estado === "verificado" && r.url;
    const art = document.createElement(verificado ? "a" : "article");
    art.className = "tarjeta" + (verificado ? " tarjeta-enlace" : "");
    if (verificado) {
      art.href = r.url;
      art.target = "_blank";
      art.rel = "noopener noreferrer";
      art.setAttribute("aria-label", r.titulo + " (se abre en otra pestaña)");
    }

    const h = document.createElement("h3");
    h.textContent = r.titulo;

    const p = document.createElement("p");
    p.textContent = r.descripcion;

    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = (zona ? zona.nombre : "") + (r.localidad ? " · " + r.localidad : "");

    art.append(h, p, meta);

    if (verificado) {
      const pie = document.createElement("span");
      pie.className = "enlace";
      pie.textContent = r.textoBoton || "Abrir sitio oficial";
      art.appendChild(pie);
    } else {
      const s = document.createElement("span");
      s.className = "pendiente";
      s.textContent = "Pendiente de revisar";
      art.appendChild(s);
    }
    return art;
  }

  // Cada categoría es un desplegable (details/summary) con una flecha hacia abajo
  function seccion(cat, recursos) {
    const det = document.createElement("details");
    det.className = "categoria";
    det.style.setProperty("--color", cat.color);

    const sum = document.createElement("summary");
    const nombre = document.createElement("span");
    nombre.className = "nombre-cat";
    nombre.textContent = cat.nombre;
    const cant = document.createElement("span");
    cant.className = "cantidad";
    cant.textContent = recursos.length + (recursos.length === 1 ? " recurso" : " recursos");
    const flecha = document.createElement("span");
    flecha.className = "flecha";
    flecha.setAttribute("aria-hidden", "true");
    flecha.textContent = "▼";
    sum.append(nombre, cant, flecha);

    const cuerpo = document.createElement("div");
    cuerpo.className = "cuerpo-cat";
    if (recursos.length === 0) {
      const v = document.createElement("p");
      v.className = "meta";
      v.textContent = "Sin recursos para esta zona";
      cuerpo.appendChild(v);
    } else {
      recursos.forEach(r => cuerpo.appendChild(tarjeta(r)));
    }

    det.append(sum, cuerpo);
    return det;
  }

  function actualizar() {
    dibujarZonas();
    contCategorias.innerHTML = "";
    let total = 0;
    CATEGORIAS.forEach(cat => {
      const recursos = RECURSOS.filter(r =>
        r.categoria === cat.id && (estado.zona === null || r.zona === estado.zona)
      );
      total += recursos.length;
      contCategorias.appendChild(seccion(cat, recursos));
    });
    vacio.hidden = total > 0;
  }

  actualizar();
})();
