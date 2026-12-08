
// ==============================
// SISTEMA DE IDIOMAS
// ==============================

const languageBtn = document.getElementById("languageBtn");

// Traducciones del sitio
const translations = {

    es: {
        // Navegación
        "nav.home": "Inicio",
        "nav.about": "Sobre mí",
        "nav.skills": "Habilidades",
        "nav.experience": "Experiencias",
        "nav.projects": "Proyectos",
        "nav.certifications": "Certificaciones",
        "nav.contact": "Contacto",

        // Inicio
        "hero.eyebrow": "PORTAFOLIO PROFESIONAL",
        "hero.greeting": "Hola, soy",
        "hero.subtitle": "Bachiller en Informática | Desarrollo de Software",
        "hero.description": "Soy Bachiller en Informática, interesado en la programación, el desarrollo de software y la tecnología. En este espacio comparto mi formación, conocimientos, proyectos y experiencias.",
        "hero.projects": "Ver proyectos",
        "hero.more": "Conocer más",
        "hero.decoration": "Aprender · Crear · Crecer",

        // Sobre mí
        "about.eyebrow": "CONÓCEME",
        "about.title": "Sobre mí",
        "about.p1": "Soy Bachiller en Informática, interesado en la programación, el desarrollo de software y las tecnologías digitales.",
        "about.p2": "Durante mi formación adquirí conocimientos en Python, desarrollo web y herramientas de Microsoft Office. También completé el programa ¡Supérate!, donde participé en actividades tecnológicas y proyectos colaborativos.",
        "about.p3": "Formé parte del desarrollo de Carthy, una plataforma de bienestar estudiantil, donde desempeñé el rol de Project Manager y asumí responsabilidades en el área técnica. Además, realicé prácticas profesionales en soporte técnico, fortaleciendo mis conocimientos en un entorno laboral.",
        "about.education": "Formación académica",
        "about.level": "Nivel académico",
        "about.degree": "Bachiller en Informática",
        "about.graduated": "Graduado",
        "about.additional": "Formación complementaria",
        "about.program": "Programa ¡Supérate!",
        "about.completed": "Programa completado",
        "about.language": "Idioma",
        "about.english": "Inglés B1",
        "about.levelIntermediate": "Nivel intermedio",

        // Habilidades
        "skills.eyebrow": "CONOCIMIENTOS",
        "skills.title": "Habilidades técnicas",
        "skills.description": "Herramientas, tecnologías y conocimientos adquiridos durante mi formación académica y experiencia en proyectos.",
        "skills.programming.title": "Programación",
        "skills.programming.description": "Fundamentos de programación y desarrollo de aplicaciones.",
        "skills.web.title": "Desarrollo web",
        "skills.web.description": "Conocimientos en creación de sitios y aplicaciones web.",
        "skills.office.title": "Ofimática",
        "skills.office.description": "Gestión de datos, documentos y presentaciones.",
        "skills.design.title": "Diseño digital",
        "skills.design.description": "Creación de recursos gráficos y prototipos de interfaces.",
        "skills.tools.title": "Herramientas de desarrollo",
        "skills.tools.description": "Entornos de programación y control de versiones.",
        "skills.support.title": "Soporte técnico",
        "skills.support.description": "Asistencia, mantenimiento y configuración de equipos informáticos.",
        "skills.support.tag1": "Diagnóstico",
        "skills.support.tag2": "Mantenimiento",
        "skills.support.tag3": "Impresoras",
        "skills.support.tag4": "Soporte a dispositivos",

        // Experiencia profesional
        "work.eyebrow": "TRAYECTORIA LABORAL",
        "work.title": "Experiencia profesional",
        "work.description": "Experiencias adquiridas durante mis prácticas profesionales, aplicando conocimientos informáticos en un entorno laboral.",
        "work.internship": "Práctica profesional",
        "work.department": "Departamento:",
        "work.support": "Soporte Técnico",
        "work.period": "Periodo:",
        "work.period1": "Enero 2026",
        "work.period2": "Octubre – diciembre 2026",
        "work.description1": "Participé en actividades de asistencia y soporte informático. Mi principal responsabilidad fue la instalación de software, especialmente antivirus y soluciones de seguridad Endpoint. También colaboré en otras tareas de soporte técnico y configuración de equipos informáticos.",
        "work.description2": "Participé en actividades de diagnóstico y mantenimiento de computadoras, instalación y configuración de impresoras, configuración de carpetas compartidas en red, soporte a dispositivos PDT y resolución de incidencias técnicas.",

        // Experiencias y actividades
        "activities.eyebrow": "TRAYECTORIA",
        "activities.title": "Experiencias y actividades",
        "activities.description": "A lo largo de mi formación he participado en diferentes experiencias que han contribuido a mi desarrollo académico, tecnológico y personal.",
        "activities.programLabel": "PROGRAMA DE FORMACIÓN",
        "activities.programDescription": "Durante tres años formé parte del programa ¡Supérate!, donde fortalecí mis conocimientos tecnológicos y habilidades personales. Participé en actividades académicas, eventos tecnológicos y proyectos colaborativos que contribuyeron a mi desarrollo académico y profesional.",
        "activities.technologyEvent": "Evento tecnológico",
        "activities.hackathon": "Participé en una experiencia de desarrollo colaborativo enfocada en la resolución de problemas, donde puse en práctica mis conocimientos tecnológicos, la creatividad y el trabajo en equipo para desarrollar ideas y soluciones.",
        "activities.expoTech": "Participé junto con mi equipo en la presentación de Carthy, mostrando su funcionamiento y explicando sus principales características a visitantes, estudiantes y docentes de otros centros ¡Supérate!.",
        "activities.academicEvent": "Evento académico",
        "activities.expoAchievements": "Participé en la Expo de Logros del programa ¡Supérate!, un espacio donde compartí los aprendizajes y conocimientos adquiridos durante mi formación, junto con otros estudiantes del programa.",

        // Proyectos
        "projects.eyebrow": "MI TRABAJO",
        "projects.title": "Proyectos destacados",
        "projects.description": "Una muestra de los proyectos en los que he participado, aplicando mis conocimientos y habilidades tecnológicas.",
        "projects.mainProject": "PROYECTO PRINCIPAL",
        "projects.carthyDescription": "Plataforma digital de bienestar estudiantil enfocada en la escucha activa, el acompañamiento y el acceso a herramientas de bienestar para comunidades educativas.",
        "projects.role": "Mi rol",
        "projects.team": "Equipo",
        "projects.members": "7 integrantes",
        "projects.management": "Gestión del proyecto",
        "projects.coordination": "Planificación y coordinación",
        "projects.technical": "Participación técnica",
        "projects.development": "Desarrollo de software",
        "projects.contributionTitle": "Mi contribución",
        "projects.contribution": "Como Project Manager, participé en la planificación, organización y coordinación del equipo de trabajo. También asumí responsabilidades en el área técnica, participando directamente en el desarrollo de la plataforma y la implementación de sus funcionalidades.",
        "projects.technologies": "Tecnologías del proyecto",
        "projects.repository": "Ver repositorio",
        "projects.otherProjects": "OTROS PROYECTOS",
        "projects.comingSoon": "Próximamente",
        "projects.futureDescription": "Aquí agregaré otros proyectos, ejercicios y trabajos realizados durante mi formación.",

        // Certificaciones
        "certifications.eyebrow": "FORMACIÓN",
        "certifications.title": "Certificaciones",
        "certifications.description": "Credenciales que respaldan mis conocimientos y formación técnica.",
        "certifications.pdf": "Ver certificado PDF ↗",
        "certifications.completed": "Completado",
        "certifications.credential": "Ver credencial ↗",
        "certifications.python1": "Fundamentos de programación con Python",
        "certifications.python2": "Continuación de la formación en Python",

        // Footer
        "footer.title": "Conectemos",
        "footer.description": "Estoy abierto a conectar con personas interesadas en la tecnología, el desarrollo de software y el aprendizaje continuo.",
        "footer.email": "Correo",
        "footer.phone": "Teléfono",
        "footer.tagline": "Desarrollo, tecnología y aprendizaje continuo.",
        "footer.copyright": "© 2026 Jonathan González. Todos los derechos reservados.",
        "footer.backToTop": "Volver al inicio ↑"
    },

    en: {
        // Navigation
        "nav.home": "Home",
        "nav.about": "About me",
        "nav.skills": "Skills",
        "nav.experience": "Experience",
        "nav.projects": "Projects",
        "nav.certifications": "Certifications",
        "nav.contact": "Contact",

        // Home
        "hero.eyebrow": "PROFESSIONAL PORTFOLIO",
        "hero.greeting": "Hello, I'm",
        "hero.subtitle": "IT Graduate | Software Development",
        "hero.description": "I am an IT graduate interested in programming, software development, and technology. This portfolio showcases my education, skills, projects, and experiences.",
        "hero.projects": "View projects",
        "hero.more": "Learn more",
        "hero.decoration": "Learn · Create · Grow",

        // About me
        "about.eyebrow": "GET TO KNOW ME",
        "about.title": "About me",
        "about.p1": "I am an IT graduate interested in programming, software development, and digital technologies.",
        "about.p2": "Throughout my education, I gained knowledge of Python, web development, and Microsoft Office tools. I also completed the ¡Supérate! program, where I participated in technology activities and collaborative projects.",
        "about.p3": "I was part of the development of Carthy, a student wellbeing platform, where I served as Project Manager and took on technical responsibilities. I also completed an internship in technical support, strengthening my skills in a professional environment.",
        "about.education": "Education",
        "about.level": "Academic level",
        "about.degree": "IT High School Diploma",
        "about.graduated": "Graduated",
        "about.additional": "Additional education",
        "about.program": "¡Supérate! Program",
        "about.completed": "Program completed",
        "about.language": "Language",
        "about.english": "English B1",
        "about.levelIntermediate": "Intermediate level",

        // Skills
        "skills.eyebrow": "KNOWLEDGE",
        "skills.title": "Technical skills",
        "skills.description": "Tools, technologies, and knowledge acquired throughout my education and project experience.",
        "skills.programming.title": "Programming",
        "skills.programming.description": "Programming fundamentals and application development.",
        "skills.web.title": "Web development",
        "skills.web.description": "Knowledge of website and web application development.",
        "skills.office.title": "Office applications",
        "skills.office.description": "Data, document, and presentation management.",
        "skills.design.title": "Digital design",
        "skills.design.description": "Creation of graphic resources and interface prototypes.",
        "skills.tools.title": "Development tools",
        "skills.tools.description": "Programming environments and version control tools.",
        "skills.support.title": "Technical support",
        "skills.support.description": "IT equipment assistance, maintenance, and configuration.",
        "skills.support.tag1": "Diagnostics",
        "skills.support.tag2": "Maintenance",
        "skills.support.tag3": "Printers",
        "skills.support.tag4": "Device support",

        // Professional experience
        "work.eyebrow": "WORK EXPERIENCE",
        "work.title": "Professional experience",
        "work.description": "Experience gained during my internships, applying IT knowledge in a professional environment.",
        "work.internship": "Internship",
        "work.department": "Department:",
        "work.support": "Technical Support",
        "work.period": "Period:",
        "work.period1": "January 2026",
        "work.period2": "October – December 2026",
        "work.description1": "I participated in IT assistance and support activities. My main responsibility was software installation, especially antivirus and Endpoint security solutions. I also assisted with other technical support tasks and computer configuration.",
        "work.description2": "I participated in computer diagnostics and maintenance, printer installation and configuration, shared network folder configuration, PDT device support, and technical issue resolution.",

        // Experiences and activities
        "activities.eyebrow": "JOURNEY",
        "activities.title": "Experiences and activities",
        "activities.description": "Throughout my education, I have participated in different experiences that have contributed to my academic, technological, and personal development.",
        "activities.programLabel": "EDUCATIONAL PROGRAM",
        "activities.programDescription": "I was part of the ¡Supérate! program for three years, where I strengthened my technological knowledge and personal skills. I participated in academic activities, technology events, and collaborative projects that contributed to my academic and professional development.",
        "activities.technologyEvent": "Technology event",
        "activities.hackathon": "I participated in a collaborative development experience focused on problem-solving, where I applied my technological knowledge, creativity, and teamwork skills to develop ideas and solutions.",
        "activities.expoTech": "Together with my team, I presented Carthy, demonstrating how it works and explaining its main features to visitors, students, and teachers from other ¡Supérate! centers.",
        "activities.academicEvent": "Academic event",
        "activities.expoAchievements": "I participated in the ¡Supérate! Expo de Logros, an event where I shared the knowledge and skills acquired during my education alongside other students in the program.",

        // Projects
        "projects.eyebrow": "MY WORK",
        "projects.title": "Featured projects",
        "projects.description": "A selection of projects I have participated in, applying my knowledge and technological skills.",
        "projects.mainProject": "MAIN PROJECT",
        "projects.carthyDescription": "A digital student wellbeing platform focused on active listening, support, and access to wellbeing resources for educational communities.",
        "projects.role": "My role",
        "projects.team": "Team",
        "projects.members": "7 members",
        "projects.management": "Project management",
        "projects.coordination": "Planning and coordination",
        "projects.technical": "Technical contribution",
        "projects.development": "Software development",
        "projects.contributionTitle": "My contribution",
        "projects.contribution": "As Project Manager, I participated in planning, organizing, and coordinating the team. I also took on technical responsibilities, directly contributing to the platform's development and the implementation of its features.",
        "projects.technologies": "Project technologies",
        "projects.repository": "View repository",
        "projects.otherProjects": "OTHER PROJECTS",
        "projects.comingSoon": "Coming soon",
        "projects.futureDescription": "I will add other projects, exercises, and assignments completed throughout my education here.",

        // Certifications
        "certifications.eyebrow": "EDUCATION",
        "certifications.title": "Certifications",
        "certifications.description": "Credentials that validate my knowledge and technical education.",
        "certifications.pdf": "View PDF certificate ↗",
        "certifications.completed": "Completed",
        "certifications.credential": "View credential ↗",
        "certifications.python1": "Programming fundamentals with Python",
        "certifications.python2": "Further training in Python",

        // Footer
        "footer.title": "Let's connect",
        "footer.description": "I am open to connecting with people interested in technology, software development, and continuous learning.",
        "footer.email": "Email",
        "footer.phone": "Phone",
        "footer.tagline": "Development, technology, and continuous learning.",
        "footer.copyright": "© 2026 Jonathan González. All rights reserved.",
        "footer.backToTop": "Back to top ↑"
    }
};

// Aplicar el idioma seleccionado
function applyLanguage(language) {

    const selectedTranslations = translations[language];

    // Traducir los textos de la página
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.getAttribute("data-i18n");
        const translation = selectedTranslations[key];

        // Si existe la traducción, actualizar el texto
        if (translation !== undefined) {
            element.textContent = translation;
        }

    });

    // Traducir las descripciones accesibles
    document.querySelectorAll("[data-i18n-aria]").forEach(element => {

        const key = element.getAttribute("data-i18n-aria");
        const translation = selectedTranslations[key];

        if (translation !== undefined) {
            element.setAttribute("aria-label", translation);
        }

    });

    // Actualizar el idioma del documento
    document.documentElement.lang = language;

    // Actualizar el texto del botón
    languageBtn.textContent = language === "es" ? "EN" : "ES";

    // Actualizar la descripción accesible del botón
    languageBtn.setAttribute(
        "aria-label",
        language === "es" ? "Switch to English" : "Cambiar a español"
    );

    // Guardar la preferencia
    localStorage.setItem("language", language);
}

// Recuperar el idioma guardado o utilizar español por defecto
const savedLanguage = localStorage.getItem("language");
const initialLanguage = savedLanguage === "en" ? "en" : "es";

// Aplicar el idioma inicial
applyLanguage(initialLanguage);

// Cambiar de idioma al pulsar el botón
languageBtn.addEventListener("click", () => {

    const currentLanguage = document.documentElement.lang;

    const newLanguage = currentLanguage === "es" ? "en" : "es";

    applyLanguage(newLanguage);

});
