// Datos del portafolio: fuente única, consumida por el frontend (script clásico)
// y por server.js (vía require) para mantener al asistente IA sincronizado.
// Contenido basado en el CV (public/documents/CV_Agustin_Elisey.pdf).
//
// PORTFOLIO_DATA tiene una versión por idioma (es/en) con la misma forma.
// Los nombres propios (empresas, proyectos, stack, títulos oficiales de
// certificación) se mantienen iguales en ambos idiomas a propósito.

const PROJECT_IMAGES = {
  arca: [
    "/images/projects/facturacion-arca-2.png",
    "/images/projects/facturacion-arca-1.png",
    "/images/projects/facturacion-arca-3.png"
  ],
  stock: [
    "/images/projects/stock-system-obras-4.png",
    "/images/projects/stock-system-obras-2.png",
    "/images/projects/stock-system-obras-1.png",
    "/images/projects/stock-system-obras-3.png"
  ],
  eat: [
    "/images/projects/atenea-eat-2.png",
    "/images/projects/atenea-eat-1.png",
    "/images/projects/atenea-eat-3.png",
    "/images/projects/atenea-eat-4.png",
    "/images/projects/atenea-eat-5.png"
  ],
  habitos: [
    "/images/projects/buenos-habitos-3.png",
    "/images/projects/buenos-habitos-1.png",
    "/images/projects/buenos-habitos-2.png"
  ]
};

const CERT_URLS = {
  networks: "https://coursera.org/share/ddb35e962997944b6eaf17c90b40c80c",
  risks: "https://coursera.org/share/61f6c01ea12b8b4fc5b9591fd3b480d0",
  foundations: "https://coursera.org/share/05b6c06ff9415ee1a18f59ef96255317",
  python: "https://www.credly.com/badges/7af9d123-2402-43e3-9e69-8f819d569342/linked_in_profile"
};

const PORTFOLIO_DATA = {
  es: {
    name: "Agustín Elisey",
    title: "Data Analyst y desarrollador full stack",
    location: "Ituzaingó, Buenos Aires",
    email: "agustinelisey22@gmail.com",
    about: `Llevo más de 2 años entre los datos y el software. Empecé cargando y corrigiendo catálogos de e-commerce.

Hoy también construyo los sistemas donde nacen esos datos: interfaz, backend y despliegue. Uso Claude Code para avanzar más rápido.

Estoy terminando la Tecnicatura en Tecnologías Web y en 2027 empiezo la Licenciatura en Ciberseguridad.`,

    experience: [
      {
        company: "Atenea Tech",
        role: "Cofundador y desarrollador full stack",
        period: "Marzo 2026 – hoy",
        bullets: [
          "Cofundé un emprendimiento con varios productos SaaS: facturación electrónica, stock para obras, gestión gastronómica y una academia online para barberías.",
          "Desarrollo el frontend con React, TypeScript y Tailwind CSS, y el backend con Node.js, Express, PostgreSQL y Prisma.",
          "Despliego en un VPS Linux con Nginx y PM2, y versiono con GitHub Actions y Docker."
        ],
        skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker"]
      },
      {
        company: "Shalion",
        role: "Data Entry Analyst",
        period: "Mayo 2024 – febrero 2026",
        bullets: [
          "Cargué, actualicé y validé datos de productos y catálogos de e-commerce para el equipo y los clientes.",
          "Consulté y corregí bases de gran volumen con SQL y Snowflake.",
          "Hice controles de calidad para detectar duplicados e inconsistencias, y corregirlos o reportarlos.",
          "Trabajé en un equipo internacional de 11 personas con metodologías ágiles."
        ],
        skills: ["SQL", "Snowflake", "Calidad de datos", "ClickUp"]
      }
    ],

    education: [
      {
        institution: "Universidad Nacional de Hurlingham",
        degree: "Licenciatura en Ciberseguridad",
        date: "Inscripto, ingreso 2027"
      },
      {
        institution: "Universidad Nacional del Oeste",
        degree: "Tecnicatura Universitaria en Tecnologías Web",
        date: "2024 – 2026, título en trámite"
      }
    ],

    certifications: [
      { title: "Connect and Protect: Networks and Network Security", issuer: "Google", date: "Sep. 2026", url: CERT_URLS.networks },
      { title: "Play It Safe: Manage Security Risks", issuer: "Google", date: "Ago. 2026", url: CERT_URLS.risks },
      { title: "Foundations of Cybersecurity", issuer: "Google", date: "Ago. 2026", url: CERT_URLS.foundations },
      { title: "Python Essentials 1", issuer: "Cisco", date: "Mar. 2024", url: CERT_URLS.python }
    ],

    skills: [
      { category: "Datos", items: ["SQL", "Snowflake", "validación e integridad", "limpieza y deduplicación", "controles de calidad", "reportes y dashboards"] },
      { category: "Bases de datos", items: ["PostgreSQL", "MySQL", "Snowflake", "Supabase", "Prisma"] },
      { category: "Desarrollo web", items: ["React", "TypeScript", "JavaScript", "Node.js", "Express", "API REST", "JWT", "Tailwind CSS"] },
      { category: "DevOps", items: ["Git", "GitHub Actions", "Docker", "Jenkins", "Linux", "Nginx", "PM2", "Postman"] },
      { category: "Ciberseguridad", items: ["gestión de riesgos", "seguridad de redes", "seguridad de la información", "protección de datos"] },
      { category: "Diseño", items: ["UI/UX", "identidad de marca", "Illustrator", "Photoshop"] },
      { category: "Idiomas", items: ["español nativo", "inglés intermedio con lectura técnica avanzada"] }
    ],

    projects: [
      {
        name: "Facturación ARCA",
        description: "Facturación electrónica integrada con ARCA/AFIP. Varias empresas operan en el mismo sistema.",
        points: [
          "Certificados digitales: genera el CSR y las claves RSA",
          "Alícuotas de IVA y facturas en PDF con código QR",
          "Acceso con autenticación JWT"
        ],
        stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma"],
        images: PROJECT_IMAGES.arca
      },
      {
        name: "Stock System Obras",
        description: "Una constructora controla desde acá su stock, sus obras, los sueldos y los gastos.",
        stack: ["React", "TypeScript", "PostgreSQL", "Docker"],
        images: PROJECT_IMAGES.stock
      },
      {
        name: "Atenea Eat",
        description: "Gestión de cafeterías y restaurantes: mesas en vivo, caja, insumos y permisos por rol.",
        stack: ["React", "TypeScript", "PostgreSQL", "Docker"],
        images: PROJECT_IMAGES.eat
      },
      {
        name: "Bitácora",
        description: "Seguimiento de búsqueda laboral que puntúa cada oferta con criterios configurables. Práctica Profesional Supervisada en la UNO, aprobada con 10.",
        stack: ["React", "TypeScript", "Supabase", "PostgreSQL", "Row Level Security"],
        images: []
      },
      {
        name: "Buenos Hábitos",
        description: "Seguimiento de hábitos diarios. Se instala en el teléfono y funciona sin conexión.",
        stack: ["React", "TypeScript", "Firebase", "PWA"],
        images: PROJECT_IMAGES.habitos
      }
    ]
  },

  en: {
    name: "Agustín Elisey",
    title: "Data Analyst and full-stack developer",
    location: "Ituzaingó, Buenos Aires",
    email: "agustinelisey22@gmail.com",
    about: `I have spent more than 2 years between data and software. I started out loading and correcting e-commerce catalogs.

Today I also build the systems where that data begins: interface, backend and deployment. I use Claude Code to move faster.

I am completing a technical degree in Web Technologies and start a bachelor's in Cybersecurity in 2027.`,

    experience: [
      {
        company: "Atenea Tech",
        role: "Co-founder and full-stack developer",
        period: "March 2026 – today",
        bullets: [
          "Co-founded a venture with several SaaS products: electronic invoicing, construction stock, restaurant management and an online academy for barbershops.",
          "I build the frontend with React, TypeScript and Tailwind CSS, and the backend with Node.js, Express, PostgreSQL and Prisma.",
          "I deploy to a Linux VPS with Nginx and PM2, and version with GitHub Actions and Docker."
        ],
        skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker"]
      },
      {
        company: "Shalion",
        role: "Data Entry Analyst",
        period: "May 2024 – February 2026",
        bullets: [
          "Loaded, updated and validated e-commerce product and catalog data for the team and its clients.",
          "Queried and corrected high-volume databases with SQL and Snowflake.",
          "Ran quality checks to find duplicates and inconsistencies, then fixed or reported them.",
          "Worked in an international team of 11 using agile methods."
        ],
        skills: ["SQL", "Snowflake", "Data quality", "ClickUp"]
      }
    ],

    education: [
      {
        institution: "Universidad Nacional de Hurlingham",
        degree: "Bachelor's in Cybersecurity",
        date: "Enrolled, starting 2027"
      },
      {
        institution: "Universidad Nacional del Oeste",
        degree: "Technical Degree in Web Technologies",
        date: "2024 – 2026, diploma in process"
      }
    ],

    certifications: [
      { title: "Connect and Protect: Networks and Network Security", issuer: "Google", date: "Sep 2026", url: CERT_URLS.networks },
      { title: "Play It Safe: Manage Security Risks", issuer: "Google", date: "Aug 2026", url: CERT_URLS.risks },
      { title: "Foundations of Cybersecurity", issuer: "Google", date: "Aug 2026", url: CERT_URLS.foundations },
      { title: "Python Essentials 1", issuer: "Cisco", date: "Mar 2024", url: CERT_URLS.python }
    ],

    skills: [
      { category: "Data", items: ["SQL", "Snowflake", "validation and integrity", "cleaning and deduplication", "quality checks", "reports and dashboards"] },
      { category: "Databases", items: ["PostgreSQL", "MySQL", "Snowflake", "Supabase", "Prisma"] },
      { category: "Web development", items: ["React", "TypeScript", "JavaScript", "Node.js", "Express", "REST APIs", "JWT", "Tailwind CSS"] },
      { category: "DevOps", items: ["Git", "GitHub Actions", "Docker", "Jenkins", "Linux", "Nginx", "PM2", "Postman"] },
      { category: "Cybersecurity", items: ["risk management", "network security", "information security", "data protection"] },
      { category: "Design", items: ["UI/UX", "brand identity", "Illustrator", "Photoshop"] },
      { category: "Languages", items: ["native Spanish", "intermediate English with advanced technical reading"] }
    ],

    projects: [
      {
        name: "Facturación ARCA",
        description: "Electronic invoicing integrated with ARCA/AFIP, Argentina's tax agency. Several companies run on the same system.",
        points: [
          "Digital certificates: generates the CSR and RSA keys",
          "VAT rates and PDF invoices with a QR code",
          "Access with JWT authentication"
        ],
        stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma"],
        images: PROJECT_IMAGES.arca
      },
      {
        name: "Stock System Obras",
        description: "Where a construction company tracks its stock, sites, payroll and expenses.",
        stack: ["React", "TypeScript", "PostgreSQL", "Docker"],
        images: PROJECT_IMAGES.stock
      },
      {
        name: "Atenea Eat",
        description: "Management for cafés and restaurants: live tables, checkout, supplies and role permissions.",
        stack: ["React", "TypeScript", "PostgreSQL", "Docker"],
        images: PROJECT_IMAGES.eat
      },
      {
        name: "Bitácora",
        description: "A job search tracker that scores each offer against configurable criteria. Supervised professional project at UNO, graded 10 out of 10.",
        stack: ["React", "TypeScript", "Supabase", "PostgreSQL", "Row Level Security"],
        images: []
      },
      {
        name: "Buenos Hábitos",
        description: "A daily habit tracker that installs on your phone and works offline.",
        stack: ["React", "TypeScript", "Firebase", "PWA"],
        images: PROJECT_IMAGES.habitos
      }
    ]
  }
};

// Textos fijos de la interfaz.
const UI_STRINGS = {
  es: {
    skip: "Saltar al contenido",
    nav: { projects: "Proyectos", experience: "Experiencia", about: "Sobre mí", skills: "Habilidades", contact: "Contacto" },
    hero: {
      role: "Data Analyst y Full Stack",
      sub: "Trabajé validando datos de e-commerce con SQL y Snowflake. Hoy desarrollo productos SaaS en Atenea Tech, que cofundé.",
      downloadCv: "Descargar CV"
    },
    sections: {
      projects: "Software que diseñé y construí",
      demo: "Una fila por producto",
      experience: "Dónde trabajé",
      about: "Sobre mí",
      skills: "Con qué trabajo",
      education: "Formación",
      certifications: "Certificaciones",
      assistant: "Preguntale a mi asistente",
      contact: "¿Trabajamos juntos?"
    },
    demo: {
      intro: "El mismo producto cargado varias veces es un problema clásico en un catálogo. Esta consulta conserva la versión más reciente y no borra nada de la tabla original.",
      engine: "Motor de base de datos",
      run: "Ejecutar consulta",
      reset: "Volver a empezar",
      running: "Ejecutando…",
      before: "filas leídas",
      after: "filas únicas",
      removed: "duplicados afuera",
      colName: "producto",
      sample: "Datos de ejemplo. La columna rn numera las versiones de cada sku, de la más nueva a la más vieja.",
      done: "Listo: quedó una fila por producto, siempre la más reciente."
    },
    project: { gallery: "Ver capturas", previewSoon: "Vista previa próximamente" },
    cert: { view: "Ver certificado" },
    ai: {
      title: "Asistente",
      sub: "Conoce mi experiencia, mis proyectos y mi formación. Puede equivocarse: ante la duda, escribime.",
      placeholder: "Escribí tu pregunta",
      welcome: "Hola, soy el asistente de Agustín. ¿Qué querés saber sobre su trabajo?",
      you: "Vos",
      assistant: "Asistente",
      thinking: "Escribiendo",
      send: "Enviar",
      connectionError: "No pude conectarme. Probá de nuevo en unos segundos."
    },
    footer: { location: "Ituzaingó, Buenos Aires, Argentina", copyright: "© 2026 Agustín Elisey" },
    aria: {
      themeToggle: "Cambiar tema claro u oscuro",
      langToggle: "Switch to English",
      modalClose: "Cerrar",
      modalPrev: "Anterior",
      modalNext: "Siguiente"
    },
    emailCopied: "Email copiado"
  },

  en: {
    skip: "Skip to content",
    nav: { projects: "Projects", experience: "Experience", about: "About", skills: "Skills", contact: "Contact" },
    hero: {
      role: "Data Analyst and Full Stack",
      sub: "I validated e-commerce data with SQL and Snowflake. Today I build SaaS products at Atenea Tech, which I co-founded.",
      downloadCv: "Download CV"
    },
    sections: {
      projects: "Software I designed and built",
      demo: "One row per product",
      experience: "Where I have worked",
      about: "About me",
      skills: "What I work with",
      education: "Education",
      certifications: "Certifications",
      assistant: "Ask my assistant",
      contact: "Shall we work together?"
    },
    demo: {
      intro: "The same product loaded several times is a classic catalog problem. This query keeps the latest version and deletes nothing from the original table.",
      engine: "Database engine",
      run: "Run query",
      reset: "Start over",
      running: "Running…",
      before: "rows read",
      after: "unique rows",
      removed: "duplicates out",
      colName: "product",
      sample: "Sample data. The rn column numbers the versions of each sku, from newest to oldest.",
      done: "Done: one row per product, always the latest."
    },
    project: { gallery: "View screenshots", previewSoon: "Preview coming soon" },
    cert: { view: "View certificate" },
    ai: {
      title: "Assistant",
      sub: "It knows my experience, projects and education. It can be wrong: if in doubt, write to me.",
      placeholder: "Type your question",
      welcome: "Hi, I'm Agustín's assistant. What would you like to know about his work?",
      you: "You",
      assistant: "Assistant",
      thinking: "Typing",
      send: "Send",
      connectionError: "I couldn't connect. Please try again in a few seconds."
    },
    footer: { location: "Ituzaingó, Buenos Aires, Argentina", copyright: "© 2026 Agustín Elisey" },
    aria: {
      themeToggle: "Toggle light or dark theme",
      langToggle: "Cambiar a español",
      modalClose: "Close",
      modalPrev: "Previous",
      modalNext: "Next"
    },
    emailCopied: "Email copied"
  }
};

// Permite reutilizar el mismo archivo desde Node (server.js) sin afectar al navegador.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { PORTFOLIO_DATA, UI_STRINGS };
}
