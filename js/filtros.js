// Arma las categorías desplegables, las tarjetas, el buscador y el filtro de zona a partir de datos.js
(function () {
  // estado.abiertas recuerda qué categorías están desplegadas al volver a dibujar
  const estado = { zona: null, busqueda: {}, abiertas: new Set() };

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

  // Quita tildes y pasa a minúsculas, para que "lanus" encuentre "Lanús"
  function normalizar(t) {
    return (t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  }

  function textoDeRecurso(r) {
    const zona = ZONAS.find(z => z.id === r.zona);
    return [r.titulo, r.descripcion, r.localidad || "", zona ? zona.nombre : ""].join(" ");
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

  // Categoría con un solo recurso: el botón va directo, sin desplegable
  function directa(cat, recurso) {
    const bloque = document.createElement("section");
    bloque.className = "categoria-directa";
    bloque.style.setProperty("--color", cat.color);
    const titulo = document.createElement("span");
    titulo.className = "nombre-cat";
    titulo.textContent = cat.nombre;
    bloque.append(titulo, tarjeta(recurso));
    return bloque;
  }

  // Dibuja solo la lista de tarjetas que coinciden con el texto del buscador
  function pintarLista(lista, msg, recursos, texto) {
    lista.innerHTML = "";
    const q = normalizar(texto);
    const filtrados = q ? recursos.filter(r => normalizar(textoDeRecurso(r)).includes(q)) : recursos;
    filtrados.forEach(r => lista.appendChild(tarjeta(r)));
    msg.textContent = filtrados.length === 0 ? "No encontramos resultados para \"" + texto.trim() + "\"." : "";
    msg.hidden = filtrados.length > 0;
  }

  // Cada categoría con varios recursos es un desplegable, con buscador debajo del título
  function seccion(cat, recursos) {
    const det = document.createElement("details");
    det.className = "categoria";
    det.dataset.cat = cat.id;
    det.style.setProperty("--color", cat.color);
    det.open = estado.abiertas.has(cat.id);
    det.addEventListener("toggle", () => {
      if (det.open) estado.abiertas.add(cat.id); else estado.abiertas.delete(cat.id);
    });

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
      det.append(sum, cuerpo);
      return det;
    }

    const buscar = document.createElement("input");
    buscar.type = "search";
    buscar.className = "buscador";
    buscar.placeholder = "Buscar en " + cat.nombre.toLowerCase() + "…";
    buscar.setAttribute("aria-label", "Buscar en " + cat.nombre);
    buscar.value = estado.busqueda[cat.id] || "";

    const msg = document.createElement("p");
    msg.className = "meta sin-resultados";
    msg.hidden = true;

    const lista = document.createElement("div");
    lista.className = "lista-cat";

    buscar.addEventListener("input", () => {
      estado.busqueda[cat.id] = buscar.value;
      pintarLista(lista, msg, recursos, buscar.value);
    });

    cuerpo.append(buscar, msg, lista);
    pintarLista(lista, msg, recursos, buscar.value);

    det.append(sum, cuerpo);
    return det;
  }

  function actualizar() {
    dibujarZonas();
    contCategorias.innerHTML = "";
    let total = 0;
    // Columna izquierda: categorías con un solo recurso. Derecha: los desplegables.
    const columnaDirectas = document.createElement("div");
    columnaDirectas.className = "directas-fila";
    const columnaListas = document.createElement("div");
    columnaListas.className = "lista-categorias";
    CATEGORIAS.forEach(cat => {
      const recursos = RECURSOS.filter(r =>
        r.categoria === cat.id && (estado.zona === null || r.zona === estado.zona)
      );
      total += recursos.length;
      if (recursos.length === 1) {
        columnaDirectas.appendChild(directa(cat, recursos[0]));
      } else {
        columnaListas.appendChild(seccion(cat, recursos));
      }
    });
    const hayDirectas = columnaDirectas.childElementCount > 0;
    contCategorias.classList.toggle("con-lateral", hayDirectas);
    contCategorias.append(...(hayDirectas ? [columnaDirectas] : []), columnaListas);
    vacio.hidden = total > 0;
  }

  // Enlace desde la app: #futuro/<categoria> despliega esa categoría y la lleva a la vista
  function abrirDesdeHash() {
    const cat = location.hash.replace("#", "").split("/")[1];
    if (!cat) return;
    estado.abiertas.add(cat);
    actualizar();
    const det = contCategorias.querySelector('details[data-cat="' + cat + '"]');
    if (det) det.scrollIntoView({ block: "start" });
  }

  window.addEventListener("hashchange", abrirDesdeHash);
  actualizar();
  abrirDesdeHash();
})();
