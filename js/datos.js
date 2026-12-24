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
  { id: "avellaneda", nombre: "Avellaneda" },
  { id: "lanus", nombre: "Lanús" },
  { id: "quilmes", nombre: "Quilmes" },
  { id: "moron", nombre: "Morón" },
  { id: "hurlingham", nombre: "Hurlingham" },
  { id: "moreno", nombre: "Moreno" },
  { id: "jose-c-paz", nombre: "José C. Paz" },
  { id: "florencio-varela", nombre: "Florencio Varela" },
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
    titulo: "Prácticas profesionalizantes en escuelas técnicas (Ciudad)",
    descripcion: "Propuesta para estudiantes de 6.º año de escuelas técnicas de la Ciudad, que combina lo aprendido en la secundaria con experiencias de trabajo reales.",
    zona: "caba",
    estado: "pendiente"
  },
  {
    categoria: "pasantias",
    titulo: "Prácticas educativas en ambientes de trabajo (provincia)",
    descripcion: "Nuevo sistema de prácticas de la Dirección General de Cultura y Educación bonaerense, según la Resolución 5356/24. Para escuelas técnicas y secundarias.",
    zona: "provincia",
    estado: "pendiente"
  },
  {
    categoria: "pasantias",
    titulo: "Pasantías educativas (ley 26.427)",
    descripcion: "Ley nacional para estudiantes mayores de 18 años de la educación superior y la formación profesional. Son pasantías en empresas y organismos públicos, sin relación laboral.",
    url: "https://www.argentina.gob.ar/trabajo/contratacion/educativa",
    zona: "nacional",
    estado: "verificado"
  },
  {
    categoria: "pasantias",
    titulo: "Experiencia Joven 3F (Tres de Febrero)",
    descripcion: "Pasantías remuneradas en áreas de la Municipalidad para jóvenes de 19 a 26 años con domicilio en Tres de Febrero. La guía de trámites explica los requisitos.",
    url: "https://guia.tresdefebrero.gov.ar/tramite/273/467/pdf",
    textoBoton: "Ver requisitos",
    zona: "tres-de-febrero",
    estado: "verificado"
  },
  {
    categoria: "pasantias",
    titulo: "Pasantías educativas de la UNAHUR",
    descripcion: "La Universidad Nacional de Hurlingham publica convocatorias de pasantías para estudiantes intermedios y avanzados de sus carreras, como Ciencias del Ambiente.",
    url: "https://unahur.edu.ar/",
    zona: "hurlingham",
    estado: "verificado"
  },
  {
    categoria: "pasantias",
    titulo: "Pasantías en empresas grandes (nota con convocatorias)",
    descripcion: "Nota con programas de pasantías de empresas como Cervecería y Maltería Quilmes y PepsiCo, con requisitos. Revisá las fechas en cada empresa.",
    url: "https://www.iprofesional.com/management/401944-las-pasantias-en-multinacionales-a-las-que-podes-aplicar-ya-mismo",
    textoBoton: "Ver nota con requisitos",
    zona: "nacional",
    estado: "verificado"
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
    descripcion: "Convocatoria 2026 con inscripción hasta el 4 de mayo. Ya cerró; la nota describe el programa.",
    url: "https://www.infobae.com/economia/networking/2026/04/15/pan-american-energy-abrio-las-inscripciones-para-su-programa-de-jovenes-profesionales-2026/",
    textoBoton: "Ver nota del programa",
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
  {
    categoria: "curriculum",
    titulo: "Europass: editor oficial de la Unión Europea",
    descripcion: "Editor oficial para armar el CV Europass. Es gratuito, permite guardar el currículum en tu perfil y descargarlo.",
    url: "https://europass.europa.eu/es",
    textoBoton: "Abrir el editor",
    zona: "online",
    estado: "verificado"
  },
  {
    categoria: "curriculum",
    titulo: "Plantillas de currículum de Microsoft Word",
    descripcion: "Plantillas gratuitas para abrir y editar directamente en Word, desde Archivo > Nuevo.",
    url: "https://support.microsoft.com/es-ES/Word/use-a-template-to-create-a-resume",
    textoBoton: "Ver cómo usar las plantillas",
    zona: "online",
    estado: "verificado"
  },
  {
    categoria: "curriculum",
    titulo: "Jooble: creador de currículum",
    descripcion: "Creador gratuito con plantillas. Según su sitio, no pide tarjeta de crédito, no tiene costos ocultos y no pone marcas de agua.",
    url: "https://es.jooble.org/cv-builder",
    textoBoton: "Abrir el creador",
    zona: "online",
    estado: "verificado"
  },

  // Test vocacional
  {
    categoria: "test",
    titulo: "Test vocacional: Universidad de Palermo",
    descripcion: "Test online y gratuito para explorar intereses. Es orientativo.",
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
    titulo: "UCA (Pontificia Universidad Católica Argentina)",
    descripcion: "Universidad privada. Campus Puerto Madero, Av. Alicia Moreau de Justo 1300, CABA.",
    url: "https://www.uca.edu.ar/",
    zona: "caba",
    localidad: "Puerto Madero",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "ITBA (Instituto Tecnológico de Buenos Aires)",
    descripcion: "Universidad privada especializada en ingeniería, tecnología y negocios. Av. Eduardo Madero 399, CABA.",
    url: "https://www.itba.edu.ar/",
    zona: "caba",
    localidad: "Puerto Madero",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UADE (Universidad Argentina de la Empresa)",
    descripcion: "Universidad privada con más de 60 años y carreras de grado y posgrado. Sede en CABA.",
    url: "https://www.uade.edu.ar/",
    zona: "caba",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "USAL (Universidad del Salvador)",
    descripcion: "Universidad privada jesuita. Sede central en CABA (Palermo) y campus en Pilar.",
    url: "https://www.usal.edu.ar/",
    zona: "caba",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UTDT (Universidad Torcuato Di Tella)",
    descripcion: "Universidad privada sin fines de lucro, con foco en ciencias sociales, economía y negocios. Campus en CABA.",
    url: "https://www.utdt.edu/",
    zona: "caba",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UDESA (Universidad de San Andrés)",
    descripcion: "Universidad privada. Campus en Victoria (Vito Dumas 284), en la zona norte del Gran Buenos Aires.",
    url: "https://www.udesa.edu.ar/",
    zona: "provincia",
    localidad: "Victoria",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNDAV (Universidad Nacional de Avellaneda)",
    descripcion: "Universidad pública y gratuita. Rectorado en España 350, Avellaneda, con sedes en Piñeyro, 12 de Octubre, Arenales y Constitución.",
    url: "https://undav.edu.ar/",
    zona: "avellaneda",
    localidad: "Avellaneda",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNQ (Universidad Nacional de Quilmes)",
    descripcion: "Universidad pública y gratuita. Sede central en Bernal (Roque Sáenz Peña 352).",
    url: "https://www.unq.edu.ar/",
    zona: "quilmes",
    localidad: "Bernal",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNLa (Universidad Nacional de Lanús)",
    descripcion: "Universidad pública y gratuita. Campus en Remedios de Escalada (29 de Septiembre 3901), Lanús.",
    url: "https://www.unla.edu.ar/",
    zona: "lanus",
    localidad: "Remedios de Escalada",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNAJ (Universidad Nacional Arturo Jauretche)",
    descripcion: "Universidad pública y gratuita. Sede central en Florencio Varela (Av. Calchaquí 6200).",
    url: "https://www.unaj.edu.ar/",
    zona: "florencio-varela",
    localidad: "Florencio Varela",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNAHUR (Universidad Nacional de Hurlingham)",
    descripcion: "Universidad pública y gratuita. Sede en Villa Tesei (Av. Gdor. Vergara 2222), Hurlingham.",
    url: "https://www.unahur.edu.ar/",
    zona: "hurlingham",
    localidad: "Villa Tesei",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNPAZ (Universidad Nacional José C. Paz)",
    descripcion: "Universidad pública y gratuita. Campus en José C. Paz (Leandro N. Alem 4731).",
    url: "https://www.unpaz.edu.ar/",
    zona: "jose-c-paz",
    localidad: "José C. Paz",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNM (Universidad Nacional de Moreno)",
    descripcion: "Universidad pública y gratuita. Sede en Moreno (Av. Bartolomé Mitre 1891).",
    url: "https://www.unm.edu.ar/",
    zona: "moreno",
    localidad: "Moreno",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "Universidad de Morón",
    descripcion: "Universidad privada fundada en 1960. Sede en Morón.",
    url: "https://www.unimoron.edu.ar/",
    zona: "moron",
    localidad: "Morón",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNGS (Universidad Nacional de General Sarmiento)",
    descripcion: "Universidad pública y gratuita. Campus en Los Polvorines.",
    url: "https://www.ungs.edu.ar/",
    zona: "provincia",
    localidad: "Los Polvorines",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNLu (Universidad Nacional de Luján)",
    descripcion: "Universidad pública y gratuita. Sede central en Luján, con sedes en Campana, San Miguel, San Fernando y CABA.",
    url: "https://www.unlu.edu.ar/",
    zona: "provincia",
    localidad: "Luján",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UMET (Universidad Metropolitana para la Educación y el Trabajo)",
    descripcion: "Universidad privada con sede en CABA. Tiene campus virtual y biblioteca en línea.",
    url: "https://www.umet.edu.ar/",
    zona: "caba",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UAI (Universidad Abierta Interamericana)",
    descripcion: "Universidad privada con sedes en Buenos Aires y Rosario.",
    url: "https://www.uai.edu.ar/",
    zona: "caba",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UFLO (Universidad de Flores)",
    descripcion: "Universidad privada con presencia en la Ciudad de Buenos Aires.",
    url: "https://www.uflouniversidad.edu.ar/",
    zona: "caba",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "Universidad Maimónides",
    descripcion: "Universidad privada con carreras de grado y posgrado. Sede en CABA (Hidalgo 775).",
    url: "https://www.maimonides.edu/",
    zona: "caba",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UMSA (Universidad del Museo Social Argentino)",
    descripcion: "Universidad privada con sede en CABA.",
    url: "https://www.umsa.edu.ar/",
    zona: "caba",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNLZ (Universidad Nacional de Lomas de Zamora)",
    descripcion: "Universidad pública y gratuita. Sede en Lomas de Zamora.",
    url: "https://www.unlz.edu.ar/",
    zona: "provincia",
    localidad: "Lomas de Zamora",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "UNLP (Universidad Nacional de La Plata)",
    descripcion: "Universidad pública y gratuita. Sede central en La Plata.",
    url: "https://unlp.edu.ar/",
    zona: "provincia",
    localidad: "La Plata",
    estado: "verificado"
  },
  {
    categoria: "universidades",
    titulo: "Universidad Austral",
    descripcion: "Universidad privada con sedes en Pilar, CABA y Rosario.",
    url: "https://www.austral.edu.ar/",
    zona: "provincia",
    localidad: "Pilar",
    estado: "verificado"
  },

  // Portales de empleo (solo links comprobados)
  {
    categoria: "empleo",
    titulo: "Portales para enviar tu CV",
    descripcion: "Lista oficial del Gobierno de la Nación. No la ordena ni la recomienda.",
    url: "https://www.argentina.gob.ar/trabajo/bolsadeempleo",
    textoBoton: "Ver la lista",
    zona: "nacional",
    estado: "verificado"
  },
  {
    categoria: "empleo",
    titulo: "Portal Empleo: cómo registrarte",
    descripcion: "Preguntas frecuentes del Portal Empleo del Gobierno nacional. Es gratuito para personas de 18 a 64 años y pide DNI, correo electrónico y celular.",
    url: "https://www.argentina.gob.ar/node/332711",
    textoBoton: "Leer preguntas frecuentes",
    zona: "nacional",
    estado: "verificado"
  },
  {
    categoria: "empleo",
    titulo: "Programa Fomentar Empleo",
    descripcion: "Programa nacional para personas de 18 a 64 años que buscan trabajo o capacitarse. La inscripción se hace en el Portal Empleo.",
    url: "https://www.argentina.gob.ar/trabajo/fomentarempleo",
    textoBoton: "Ver el programa",
    zona: "nacional",
    estado: "verificado"
  },
  {
    categoria: "empleo",
    titulo: "Trabajo y empleo (Argentina.gob.ar)",
    descripcion: "Página del Gobierno nacional con trámites y programas de trabajo y empleo.",
    url: "https://www.argentina.gob.ar/tema/trabajar",
    textoBoton: "Ver la página",
    zona: "nacional",
    estado: "verificado"
  },
  {
    categoria: "empleo",
    titulo: "Intermediación laboral (Ciudad)",
    descripcion: "Servicio de la Ciudad para buscar trabajo: te inscribís en su base sociolaboral y recibís información sobre ofertas y capacitaciones.",
    url: "https://buenosaires.gob.ar/desarrollohumanoyhabitat/intermediacion-laboral",
    textoBoton: "Ver el servicio",
    zona: "caba",
    estado: "verificado"
  },
  {
    categoria: "empleo",
    titulo: "Empleo (Municipalidad de Tres de Febrero)",
    descripcion: "Dirección de Empleo de la Municipalidad: orientación para buscar trabajo, ofertas laborales y programas de entrenamiento.",
    url: "https://www.tresdefebrero.gov.ar/empleo3f/",
    textoBoton: "Ver el servicio",
    zona: "tres-de-febrero",
    estado: "verificado"
  },
  {
    categoria: "empleo",
    titulo: "Secretaría de Producción, Comercio y Empleo (Lanús)",
    descripcion: "Área de empleo de la Municipalidad de Lanús. Su página menciona programas de formación.",
    url: "https://www.lanus.gob.ar/secretaria-de-produccion-comercio-y-empleo",
    textoBoton: "Ver la secretaría",
    zona: "lanus",
    estado: "verificado"
  },
  {
    categoria: "empleo",
    titulo: "Portal de Empleo (Florencio Varela)",
    descripcion: "Portal de intermediación laboral de la Municipalidad: registro, carga de CV y ofertas laborales.",
    url: "https://empleo.florenciovarela.gov.ar/",
    textoBoton: "Ir al portal",
    zona: "florencio-varela",
    estado: "verificado"
  },
  {
    categoria: "empleo",
    titulo: "Oficina de Empleo (Quilmes)",
    descripcion: "Oficina de Empleo de la Municipalidad: orientación laboral, apoyo para buscar trabajo y asistencia para emprendedores.",
    url: "https://www.quilmes.gov.ar/gestion/oficina_de_empleo.php",
    textoBoton: "Ver la oficina",
    zona: "quilmes",
    estado: "verificado"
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
    version: "1.6.0",
    titulo: "Inicio renovado, foto de perfil, banner y más",
    cambios: [
      "Foto de perfil y banner arriba de tu Inicio: tocá la foto o el banner y el lapicito para cambiarlos.",
      "Editar imagen, como en Discord: arrastrá, acercá y girá la imagen. Banner al estilo YouTube y 6 banners de fábrica.",
      "La foto y el banner se guardan en la copia de seguridad (.som).",
      "Inicio renovado: el próximo examen de un vistazo, los próximos 7 días con ícono según el tipo y un recordatorio para cargar la nota después de un examen, exposición o TP.",
      "Recordar usuario: activalo en Mi cuenta y al entrar solo ponés la contraseña. La contraseña nunca se guarda.",
      "Más avisos: 1 semana antes y 3 días antes de cada examen, tarea, exposición o TP. Elegís cuáles en Mi cuenta > Notificaciones.",
      "Celular: deslizá el dedo hacia la izquierda en cualquier parte para cerrar el menú.",
      "Arreglo: “No lleva nota” ahora también se guarda en la copia de seguridad."
    ]
  },
  {
    version: "1.5.0",
    titulo: "Tutorial de bienvenida",
    cambios: [
      "La primera vez que entrás, S.O.M. te muestra un recorrido por el menú. Lo podés saltear cuando quieras.",
      "Podés volver a ver el tutorial desde Ayuda y sugerencias.",
      "Sugerencias: antes de enviar, ahora podés cancelar.",
      "Sobre nosotros tiene el link a la página de S.O.M."
    ]
  },
  {
    version: "1.4.0",
    titulo: "Avisos en el celular y compartir horario",
    cambios: [
      "Avisos en el celular: te avisa de exámenes, tareas, exposiciones y TP aunque la app esté cerrada.",
      "Configurable desde Mi cuenta > Notificaciones: elegís qué avisar y cuándo, y podés probar que funcione.",
      "Compartir horario desde el celular: arma la imagen de tu horario para mandarla por WhatsApp o donde quieras.",
      "En la compu, las ventanas de diálogo se ajustan mejor a lo que tienen adentro."
    ]
  },
  {
    version: "1.3.3",
    titulo: "Arreglo para el celular",
    cambios: [
      "El aviso de versión nueva en el celular ahora abre la descarga del APK.",
      "Los links de las materias y de Mi futuro se abren en el navegador."
    ]
  },
  {
    version: "1.3.2",
    titulo: "Elegí con qué nota aprobás y mejoras para el celular",
    cambios: [
      "Nota de aprobación: en Mi cuenta elegís con qué nota se aprueba en tu colegio (del 4 al 10).",
      "Nuevo inicio de sesión en el celular, más limpio y moderno.",
      "Menú deslizando: pasá el dedo hacia la derecha para abrirlo y hacia la izquierda para cerrarlo.",
      "Notas y Tareas en el celular: las tarjetas ya no se aprietan al cargar datos.",
      "Gráfico de promedio completo, con todos los meses.",
      "Calendario: en el celular el mes va arriba y el día elegido abajo."
    ]
  },
  {
    version: "1.3.1",
    titulo: "Mejoras para la versión de celular",
    cambios: [
      "Las pantallas se acomodan bien en celulares: los botones de arriba ya no quedan cortados.",
      "Ya no se abre el teclado solo al entrar.",
      "Mi futuro y Notas se ven bien en pantallas chicas.",
      "La ventana de nueva materia y el selector de color entran enteros en el celular.",
      "La app del celular ahora avisa cuando hay una versión nueva."
    ]
  },
  {
    version: "1.3.0",
    titulo: "Mi futuro y borrado de horario",
    cambios: [
      "Mi futuro: sección para organizar tu último año con listas de pasos (papeles de la facultad, inscripciones, lo que necesites). Aparece si tildás “Egreso este año” en Mi cuenta.",
      "Borrar horario: con el horario desbloqueado, un botón borra todas las clases de una, con confirmación y la opción de borrar también los recreos.",
      "Más rápido: la pantalla de Materias carga mucho más rápido, sobre todo en compus lentas.",
      "Sin repetidos: si apretás Guardar varias veces seguidas, se guarda una sola vez.",
      "Ventanas chicas: los títulos ya no se parten letra por letra cuando la ventana no está maximizada.",
      "Egreso este año: la opción “Último año” cambió de nombre para que se entienda en cualquier colegio."
    ]
  },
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

const VERSION_ACTUAL = "1.6.0";
