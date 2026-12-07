// Datos de la página de recursos de S.O.M.
// Para cambiar un link o un texto, editá solo este archivo.
//
// estado: "verificado" (link revisado) o "pendiente" (todavía no se revisó; no se muestra el link)

const CATEGORIAS = [
  { id: "pasantias",     nombre: "Pasantías y prácticas", color: "#E8772E" },
  { id: "trainee",       nombre: "Trainee y jóvenes profesionales", color: "#2F6DB5" },
  { id: "curriculum",    nombre: "Armar currículum", color: "#7B4FB8" },
  { id: "test",          nombre: "Test vocacional", color: "#2E9E6A" },
  { id: "universidades", nombre: "Universidades", color: "#C23B5B" },
  { id: "descargas",     nombre: "Descargas", color: "#4B5563" },
  { id: "empleo",        nombre: "Portales de empleo", color: "#B45309" }
];

const ZONAS = [
  { id: "caba",          nombre: "CABA" },
  { id: "tres-de-febrero", nombre: "Tres de Febrero" },
  { id: "vicente-lopez", nombre: "Vicente López" },
  { id: "san-martin",    nombre: "San Martín" },
  { id: "la-matanza",    nombre: "La Matanza" },
  { id: "provincia",     nombre: "Provincia de Buenos Aires" },
  { id: "online",        nombre: "Online" }
];

const RECURSOS = [
  // Pasantías y prácticas
  {
    categoria: "pasantias",
    titulo: "Prácticas profesionalizantes (DGCyE)",
    descripcion: "Guía oficial de la provincia. Falta encontrar la página exacta de prácticas.",
    url: "https://abc.gob.ar/",
    zona: "provincia",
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

  // Test vocacional
  {
    categoria: "test",
    titulo: "Test vocacional: Universidad de Palermo",
    descripcion: "Test gratuito y orientativo de una universidad privada. No reemplaza una orientación profesional con psicólogos o psicopedagogos.",
    url: "https://www.palermo.edu/ingresantes/test-vocacional.html",
    zona: "online",
    estado: "pendiente"
  },

  // Universidades
  {
    categoria: "universidades",
    titulo: "UNTREF (Universidad Nacional de Tres de Febrero)",
    descripcion: "Sedes en Caseros, Palomar, Villa Lynch, Sáenz Peña y CABA. Direcciones a confirmar en el sitio oficial.",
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
    titulo: "UTN Facultad Regional Buenos Aires",
    descripcion: "Pública. Medrano 951, CABA.",
    url: "https://frba.utn.edu.ar/",
    zona: "caba",
    localidad: "Ciudad de Buenos Aires",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "Universidad de Buenos Aires (UBA)",
    descripcion: "Pendiente de buscar sedes y link oficial.",
    url: "",
    zona: "caba",
    estado: "pendiente"
  },
  {
    categoria: "universidades",
    titulo: "Universidades de Vicente López",
    descripcion: "Pendiente: no encontramos todavía una universidad con sede en Vicente López.",
    url: "",
    zona: "vicente-lopez",
    estado: "pendiente"
  },

  // Descargas
  {
    categoria: "descargas",
    titulo: "Instalador de S.O.M.",
    descripcion: "Última versión de la app para Windows.",
    url: "https://github.com/arrochoo/SOM-releases/releases",
    zona: "online",
    estado: "verificado"
  },

  // Portales de empleo y trainee: pendiente
  {
    categoria: "trainee",
    titulo: "Programas de trainee",
    descripcion: "Pendiente de buscar portales oficiales de cada empresa.",
    url: "",
    zona: "online",
    estado: "pendiente"
  },
  {
    categoria: "empleo",
    titulo: "Portales de empleo",
    descripcion: "Pendiente de elegir portales conocidos (sin ofertas puntuales).",
    url: "",
    zona: "online",
    estado: "pendiente"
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
