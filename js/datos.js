// Datos de la página de S.O.M.
// Para cambiar un link o un texto, editá solo este archivo.
//
// estado: "verificado" (link revisado; la tarjeta entera abre el link)
//         "pendiente" (todavía no se revisó; no se muestra el link)

const CATEGORIAS = [
  { id: "pasantias",     nombre: "Pasantías y prácticas", color: "#FF7A1A" },
  { id: "trainee",       nombre: "Trainee y jóvenes profesionales", color: "#4FA3FF" },
  { id: "curriculum",    nombre: "Armar currículum", color: "#B07CFF" },
  { id: "test",          nombre: "Test vocacional", color: "#3DDC97" },
  { id: "universidades", nombre: "Universidades", color: "#FF5C7A" },
  { id: "empleo",        nombre: "Portales de empleo", color: "#FFC233" },
  { id: "descargas",     nombre: "Descargas", color: "#9AA3B2" }
];

const ZONAS = [
  { id: "caba",            nombre: "CABA" },
  { id: "tres-de-febrero", nombre: "Tres de Febrero" },
  { id: "vicente-lopez",   nombre: "Vicente López" },
  { id: "san-martin",      nombre: "San Martín" },
  { id: "la-matanza",      nombre: "La Matanza" },
  { id: "provincia",       nombre: "Provincia de Buenos Aires" },
  { id: "nacional",        nombre: "Todo el país" },
  { id: "online",          nombre: "Online" }
];

const RECURSOS = [
  // Pasantías y prácticas
  {
    categoria: "pasantias",
    titulo: "Prácticas de Formación para el Empleo (Ciudad)",
    descripcion: "Régimen del Gobierno de la Ciudad para hacer prácticas formativas en ambientes de trabajo.",
    url: "https://buenosaires.gob.ar/desarrolloeconomico/trabajo/practicas-de-formacion-para-el-empleo",
    zona: "caba",
    estado: "verificado"
  },
  {
    categoria: "pasantias",
    titulo: "Prácticas profesionalizantes (DGCyE)",
    descripcion: "Guía oficial de la provincia. Falta encontrar la página exacta de prácticas.",
    url: "https://abc.gob.ar/",
    zona: "provincia",
    estado: "pendiente"
  },
  {
    categoria: "pasantias",
    titulo: "Pasantías educativas (ley 26.427)",
    descripcion: "Ley nacional del Sistema de Pasantías Educativas para estudiantes de educación superior. Falta el link oficial.",
    url: "",
    zona: "nacional",
    estado: "pendiente"
  },

  // Trainee y jóvenes profesionales (links a notas con la convocatoria)
  {
    categoria: "trainee",
    titulo: "Jóvenes Profesionales de PepsiCo (Next Gen)",
    descripcion: "Programa para recién graduados, con rotación por áreas de la empresa. La nota explica requisitos y cómo inscribirse.",
    url: "https://www.iprofesional.com/management/413363-pepsico-busca-jovenes-profesionales-requisitos-y-como-inscribirse",
    textoBoton: "Ver nota con requisitos",
    zona: "nacional",
    estado: "verificado"
  },
  {
    categoria: "trainee",
    titulo: "Jóvenes Profesionales de TGN",
    descripcion: "Convocatoria para graduados de carreras de ingeniería, de hasta 29 años.",
    url: "https://www.iprofesional.com/management/454469-importante-energetica-argentina-busca-jovenes-profesionales-como-postularse",
    textoBoton: "Ver nota con requisitos",
    zona: "nacional",
    estado: "verificado"
  },
  {
    categoria: "trainee",
    titulo: "Jóvenes Profesionales de Pan American Energy",
    descripcion: "Programa de incorporación en sedes de todo el país. La nota explica cómo inscribirse.",
    url: "https://www.infobae.com/economia/networking/2026/04/15/pan-american-energy-abrio-las-inscripciones-para-su-programa-de-jovenes-profesionales-2026/",
    textoBoton: "Ver nota con inscripción",
    zona: "nacional",
    estado: "verificado"
  },
  {
    categoria: "trainee",
    titulo: "Programas de trainee de otras empresas",
    descripcion: "Pendiente de agregar más programas con link oficial.",
    url: "",
    zona: "nacional",
    estado: "pendiente"
  },

  // Armar currículum
  {
    categoria: "curriculum",
    titulo: "Canva: currículum",
    descripcion: "Plantillas de currículum en español (Argentina). El plan gratuito tiene límites.",
    url: "https://www.canva.com/es_ar/crear/curriculum-vitae/",
    zona: "online",
    estado: "verificado"
  },
  {
    categoria: "curriculum",
    titulo: "Adobe Express: currículum sencillo",
    descripcion: "Generador de currículum gratuito con plantillas. Permite descargar el resultado en PDF.",
    url: "https://www.adobe.com/es/express/create/resume/simple",
    zona: "online",
    estado: "verificado"
  },

  // Test vocacional
  {
    categoria: "test",
    titulo: "Test vocacional: Universidad de Palermo",
    descripcion: "Test online y gratuito para explorar intereses y áreas de estudio. Es orientativo y no reemplaza una orientación profesional con psicólogos o psicopedagogos.",
    url: "https://www.palermo.edu/ingresantes/test-vocacional.html",
    zona: "online",
    estado: "verificado"
  },

  // Universidades
  {
    categoria: "universidades",
    titulo: "UBA (Universidad de Buenos Aires)",
    descripcion: "Universidad pública y gratuita. Tiene CBC, el primer año común de todas sus carreras. Facultades en CABA, como Ingeniería (Av. Paseo Colón 850).",
    url: "https://www.uba.ar/",
    zona: "caba",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "Universidad de Palermo",
    descripcion: "Universidad privada, con sede en CABA y carreras presenciales, online y combinadas.",
    url: "https://www.palermo.edu/",
    zona: "caba",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UTN Facultad Regional Buenos Aires",
    descripcion: "Universidad pública. Medrano 951, CABA.",
    url: "https://frba.utn.edu.ar/",
    zona: "caba",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNTREF (Universidad Nacional de Tres de Febrero)",
    descripcion: "Sedes en Caseros (Valentín Gómez 4752 y 4828, Av. San Martín 2921 y 2508), Palomar (Los Aromos 6231), Villa Lynch y Sáenz Peña (rectorado, Mosconi 2736). Confirmar en el sitio oficial.",
    url: "https://www.untref.edu.ar/",
    zona: "tres-de-febrero",
    localidad: "Caseros",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNSAM (Universidad Nacional de San Martín)",
    descripcion: "Pública y gratuita. Campus Miguelete, 25 de Mayo y Francia.",
    url: "https://www.unsam.edu.ar/",
    zona: "san-martin",
    localidad: "San Martín",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNLaM (Universidad Nacional de La Matanza)",
    descripcion: "Pública. Sede San Justo.",
    url: "https://www.unlam.edu.ar/",
    zona: "la-matanza",
    localidad: "San Justo",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UCES (Universidad de Ciencias Empresariales y Sociales)",
    descripcion: "Universidad privada. Sedes en Vicente López (12 de Octubre 41), Olivos y San Isidro, y también en CABA.",
    url: "http://www.uces.edu.ar/",
    zona: "vicente-lopez",
    localidad: "Vicente López",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UBA · CBC sede Vicente López",
    descripcion: "El CBC es el primer año común de las carreras de la UBA. Tiene una sede en Vicente López (zona norte).",
    url: "https://www.uba.ar/",
    zona: "vicente-lopez",
    localidad: "Vicente López",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "Universidad Siglo 21 · Centro en Vicente López",
    descripcion: "Universidad privada con centro universitario en Vicente López. Falta el link oficial.",
    url: "",
    zona: "vicente-lopez",
    localidad: "Vicente López",
    estado: "pendiente"
  },
  {
    categoria: "universidades",
    titulo: "UAI (Universidad Abierta Interamericana) · sede Tigre",
    descripcion: "Universidad privada. Sede en Tigre (zona norte). Falta confirmar el link oficial.",
    url: "",
    zona: "provincia",
    localidad: "Tigre",
    estado: "pendiente"
  },

  // Portales de empleo
  {
    categoria: "empleo",
    titulo: "Computrabajo",
    descripcion: "Bolsa de trabajo con muchas ofertas. Se puede filtrar por \"sin experiencia\".",
    url: "https://www.computrabajo.com.ar/",
    zona: "nacional",
    estado: "verificado"
  },
  {
    categoria: "empleo",
    titulo: "Bumeran",
    descripcion: "Portal de empleo con búsqueda por localidad, área y tipo de contratación.",
    url: "https://www.bumeran.com.ar/",
    zona: "nacional",
    estado: "verificado"
  },
  {
    categoria: "empleo",
    titulo: "Portal Empleo (Gobierno de la Nación)",
    descripcion: "Plataforma oficial del Estado con programas de inserción laboral y capacitación.",
    url: "https://www.argentina.gob.ar/empleo",
    zona: "nacional",
    estado: "verificado"
  },
  {
    categoria: "empleo",
    titulo: "TrabajoBA (Ciudad)",
    descripcion: "Bolsa de empleo de la Ciudad de Buenos Aires. Falta el link oficial.",
    url: "",
    zona: "caba",
    estado: "pendiente"
  },

  // Descargas
  {
    categoria: "descargas",
    titulo: "Instalador de S.O.M.",
    descripcion: "Última versión de la app para Windows.",
    url: "https://github.com/arrochoo/SOM-releases/releases/latest",
    zona: "online",
    estado: "verificado"
  }
];

// Novedades de cada versión (la más nueva primero)
const NOVEDADES = [
  {
    version: "1.2.0",
    titulo: "S.O.M. estrena logo",
    cambios: [
      "El día de hoy resaltado en el horario, y copiar las clases de un día a otro.",
      "Cuánto necesitás en la próxima evaluación, y un mini gráfico por materia.",
      "Pendientes de cada materia a la vista.",
      "Filtrá tus tareas: pendientes, entregadas o vencidas.",
      "Duplicar tareas y ordenar materias.",
      "Resumen de tu semana en Inicio."
    ]
  }
];

const VERSION_ACTUAL = "1.2.0";
