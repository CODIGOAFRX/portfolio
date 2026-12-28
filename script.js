// La barra sobre la portada: transparente mientras el globo está detrás y negra cuando la cabecera ya se mueve y
// su texto le pasa por debajo. Se llama en cada paso del scroll: sólo se toca el documento si algo cambia.
(() => {
    const hero = document.getElementById('hero'), navbar = document.querySelector('.navbar');
    if (!hero || !navbar) return;
    let final = 0, barra = 0, encima = null, opaca = null;
    const mirar = () => {
        const fin = final - window.scrollY, ahora = fin > barra, fondo = fin < window.innerHeight - 2;
        if (ahora !== encima) navbar.classList.toggle('sobre-portada', encima = ahora);
        if (fondo !== opaca) navbar.classList.toggle('con-fondo', opaca = fondo);
    };
    const situar = () => { final = hero.offsetTop + hero.offsetHeight; barra = navbar.offsetHeight; mirar(); };
    window.addEventListener('scroll', mirar, { passive: true });
    window.addEventListener('resize', situar);
    new ResizeObserver(situar).observe(hero);
    situar();
})();

document.addEventListener('DOMContentLoaded', () => {
    // Scroll reveals using Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        // La carga pasa a escondidas por algunas secciones (carga.js): eso no cuenta como verlas
        if (document.documentElement.classList.contains('cargando')) return;
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-element');
                // Optional: Stop observing once animated in to keep it visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden-element');
    hiddenElements.forEach((el) => observer.observe(el));

    // Las imágenes se piden y se decodifican unas pantallas antes de que hagan falta: si se dejan para cuando
    // asoman, las grandes dan un tirón. Con ahorro de datos se quedan con la carga perezosa del navegador.
    if (!(navigator.connection && navigator.connection.saveData)) {
        const ahead = new IntersectionObserver((entries, self) => {
            entries.forEach(({ isIntersecting, target }) => {
                if (!isIntersecting) return;
                self.unobserve(target);
                target.loading = 'eager';
                if (target.decode) target.decode().catch(() => {});
            });
        }, { rootMargin: '300% 0px' });
        document.querySelectorAll('main img[loading="lazy"]').forEach(img => ahead.observe(img));
    }

    // Las escenas anteriores cambian de altura al arrancar. Ajustar el enlace
    // de vuelta desde AF Studio una vez que ya se ha calculado la distribución.
    if (location.hash === '#af-studio') {
        const card = document.getElementById('af-studio');
        const stop = new AbortController();
        for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
            window.addEventListener(event, () => stop.abort(), { passive: true, signal: stop.signal });
        }
        window.addEventListener('load', () => {
            const until = performance.now() + 650;
            function align() {
                if (!card || stop.signal.aborted || location.hash !== '#af-studio') return stop.abort();
                const delta = card.getBoundingClientRect().top - 80;
                if (Math.abs(delta) > 2) window.scrollBy({ top: delta, behavior: 'instant' });
                if (performance.now() < until) requestAnimationFrame(align);
                else stop.abort();
            }
            requestAnimationFrame(align);
        }, { once: true });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mark the section currently in view in the navigation (aria-current).
    const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    const navTargets = navLinks
        .map(link => [link, document.querySelector(link.getAttribute('href'))])
        .filter(([, section]) => section);
    if (navTargets.length) {
        // Se marca la sección que cruza la línea media de la pantalla. Si hay varias (la
        // Trilogía AF está dentro de Productos), gana la última en el documento, que es la
        // más interior. En secciones sin enlace (hero, perfil, trayectoria, laboratorio
        // visual) no se marca nada, para no dejar encendido el enlace de la anterior.
        let current = null;
        let queued = false;
        const updateCurrent = () => {
            queued = false;
            const middle = window.innerHeight / 2;
            let found = null;
            navTargets.forEach(([link, section]) => {
                const rect = section.getBoundingClientRect();
                if (rect.top <= middle && rect.bottom > middle) found = link;
            });
            if (found === current) return;
            current?.removeAttribute('aria-current');
            found?.setAttribute('aria-current', 'true');
            current = found;
        };
        const queueUpdate = () => {
            if (queued) return;
            queued = true;
            requestAnimationFrame(updateCurrent);
        };
        window.addEventListener('scroll', queueUpdate, { passive: true });
        window.addEventListener('resize', queueUpdate, { passive: true });
        updateCurrent();
    }

    // The logo reads «Desarrollador.» while the big hero name is on screen and switches to
    // «Pedro Gómez.» once it has left, so the name is never shown twice at once.
    const logo = document.querySelector('.navbar .logo');
    const heroName = document.querySelector('.hero .name');
    if (logo && heroName && 'IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            logo.classList.toggle('show-name', !entry.isIntersecting);
        }, { rootMargin: '-80px 0px 0px 0px' }).observe(heroName);
    } else if (logo) {
        logo.classList.add('show-name');
    }

    // Handle Navbar hide/show on scroll
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (scrollTop > lastScrollTop && scrollTop > navbar.offsetHeight) {
            // Downscroll -> hide navbar
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Upscroll -> show navbar
            navbar.style.transform = 'translateY(0)';
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
    }, { passive: true });

    // Project content is kept locally so private repositories and GitHub rate limits
    // never leave the portfolio without information.
    const projectsContainer = document.getElementById('github-projects');
    const projects = [
        {
            name: 'AFRWIDGETS',
            status: 'Escritorio nativo · Windows 10 y 11',
            description: 'Trece widgets de escritorio nativos para Windows con seis estéticas distintas, sin Electron ni WebView.',
            goal: 'Tener widgets de reloj, tiempo, calendario, música, sistema, red y foco siempre visibles en el escritorio con un consumo mínimo de memoria y procesador.',
            tech: 'Rust, Win32, Direct2D, DirectWrite, WinRT, DPAPI, OAuth 2.0 con PKCE, Inno Setup y Cloudflare Workers.',
            features: '13 widgets en tres tamaños (S, M y L), seis estéticas (Suizo, Noche, Instrumento, Aire, Grotesca y Grotesca negra), 13 colores de acento, imantado a rejilla de 8 px, bandeja del sistema e integración con Google Calendar en solo lectura.',
            result: 'Con los 13 widgets abiertos a la vez consume 6,1 MB de RAM y 0,17 % de CPU; el ejecutable pesa 976 KB (con tipografías incrustadas) y el instalador 2,3 MB.',
            href: '/proyecto/afrwidgets/',
            linkLabel: 'Ver AFRWIDGETS',
            codeHref: 'https://github.com/CODIGOAFRX/AFRWIDGETS'
        },
        {
            name: 'Tune?',
            status: 'Herramienta de audio · Primera versión',
            description: 'Analizador de tonalidad y tempo para beats y canciones que funciona en el navegador.',
            goal: 'Encontrar una estimación de BPM, tonalidad y código Camelot sin enviar el audio a un servidor.',
            tech: 'React, Essentia.js, WebAssembly, Vite, Web Audio API y Web Workers.',
            features: 'Carga de audio, análisis armónico y rítmico, alternativas de interpretación y reproducción local. Interfaz adaptable a móvil.',
            result: 'Segunda versión contrastada con bases reales: seguimiento del ritmo, perfiles de tonalidad y aviso de lecturas ambiguas. Los resultados siguen siendo estimaciones.',
            href: '/proyecto/tune-interrogacion/',
            linkLabel: 'Abrir Tune?'
        },
        {
            name: 'SCORM a PDF',
            status: 'Herramienta educativa · Disponible',
            description: 'Convierte cursos SCORM en un temario PDF legible, directamente en el navegador.',
            goal: 'Recuperar el contenido de cursos publicados para consultarlo, revisarlo e imprimirlo sin subir archivos a un servidor.',
            tech: 'TypeScript, Vite, JSZip, DOMPurify y pdfmake.',
            features: 'Vista previa, selección de lecciones, imágenes, índice con páginas y anexos opcionales de actividades y soluciones.',
            result: 'Validado con un curso Rise real: seis lecciones, 18 imágenes y 27 preguntas. Admite Rise y SCORM HTML estático; otros formatos pueden necesitar adaptación.',
            href: '/proyecto/scorm-pdf/',
            linkLabel: 'Abrir herramienta'
        },
        {
            name: 'ORBIS',
            status: 'Prototipo técnico · Proyecto final DAM',
            description: 'Visualizador que transforma el espectro de una señal de audio en geometría 3D orgánica en tiempo real.',
            goal: 'Hacer visible el equilibrio de una mezcla y explorar nuevas aplicaciones educativas y creativas para el análisis de audio.',
            tech: 'Python 3.11, NumPy, SciPy, SoundDevice, Blender 3.6, Geometry Nodes, sockets y JSON.',
            features: 'FFT, RMS y frecuencia dominante; exportación continua cada 100 ms y enlace en vivo con una malla deformable en Blender.',
            result: 'Prototipo alpha funcional desarrollado junto a David Erik García como proyecto final de Desarrollo de Aplicaciones Multiplataforma.',
            href: 'https://github.com/CODIGOAFRX/ORBIS',
            linkLabel: 'GitHub'
        },
        {
            name: 'ORBIS 2',
            status: 'Experimento audiovisual · Prototipo web',
            description: 'Visualizador que transforma tu música en una esfera 3D orgánica, directamente en el navegador.',
            goal: 'Explorar el sonido a través de la forma: los graves expanden, los medios crean relieve y los agudos estrechan la esfera.',
            tech: 'React, TypeScript, Three.js, Web Audio API y Vite.',
            features: 'Audio local, demo, reproducción, tres materiales, color, sensibilidad, movimiento, suavizado y pantalla completa.',
            result: 'Prototipo web funcional basado en ORBIS, el proyecto final DAM desarrollado con David Erik García. El audio se procesa en el dispositivo.',
            href: '/proyecto/orbis-2/',
            linkLabel: 'Abrir ORBIS 2'
        },
        {
            name: 'GSMFair',
            status: 'Machine Learning responsable',
            description: 'Mini-framework local para auditar y reducir disparidades entre grupos en sistemas automáticos de clasificación de CV.',
            goal: 'Mitigar diferencias en tasas de falsos positivos y falsos negativos sin reentrenar el modelo original ni enviar datos a la nube.',
            tech: 'Python, NumPy, Pandas, Scikit-learn y procesamiento reproducible de CSV.',
            features: 'Ajuste de umbrales por grupo, mitigación con predicciones binarias e informes comparativos antes y después del tratamiento.',
            result: 'En el ejemplo documentado reduce a la mitad las brechas de FPR y FNR, manteniendo todo el flujo en local.',
            href: 'https://github.com/CODIGOAFRX/sesgo_framework',
            linkLabel: 'GitHub'
        },
        {
            name: 'Tareas',
            status: 'Experimento con agentes · Claude Code',
            description: 'Lista de tareas hecha de principio a fin por tres agentes de Claude Code: un orquestador que reparte el trabajo, un developer que lo implementa y un tester que lo valida.',
            goal: 'Probar un ciclo de desarrollo con agentes de papeles separados: el developer no puede tocar los tests y el tester no puede tocar el código, y cada tarea vuelve al developer hasta que el tester da el visto bueno.',
            tech: 'JavaScript sin frameworks, CSS, localStorage, node:test, Playwright y subagentes de Claude Code. Servida por un Worker de Cloudflare.',
            features: 'Añadir, completar, filtrar y borrar tareas; contador de pendientes; guardado que sobrevive a datos corruptos; texto pintado sin innerHTML; modo oscuro y uso completo con teclado.',
            result: 'Tres tareas y cuatro vueltas: la interfaz falló la primera prueba por un error en consola y pasó en la segunda. 78 tests en verde y nueve criterios comprobados en un navegador real.',
            href: '/proyecto/tareas/',
            linkLabel: 'Abrir Tareas',
            codeHref: 'https://github.com/CODIGOAFRX/tareas'
        },
        {
            name: 'TrackMix',
            status: 'En desarrollo',
            description: 'API de analítica musical que transforma cada escucha en hábitos, rankings y resúmenes personalizados.',
            goal: 'Construir un backend de analítica musical similar a una versión simplificada de Spotify Wrapped.',
            tech: 'Java 17, Spring Boot, Spring Data JPA, Hibernate, PostgreSQL o MySQL, Maven, Lombok y OpenAPI.',
            features: 'Usuarios, artistas, canciones, escuchas individuales, tops, uso diario y horario, distribución por género y resumen anual.',
            result: 'Arquitectura por capas y modelo relacional preparados para ampliar las métricas y consumidores de la API.',
            href: 'https://github.com/CODIGOAFRX/TrackMix',
            linkLabel: 'GitHub'
        }
    ];

    if (projectsContainer) {
        projects.forEach((project, index) => {
            const article = document.createElement('article');
            article.className = `project-item${project.featured ? ' project-featured' : ''} hidden-element`;
            const detailsId = `project-details-${index}`;

            const projectAction = (project.private
                ? '<span class="project-link project-link-disabled" aria-label="Repositorio privado">Privado</span>'
                : `<a href="${project.href}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="Abrir ${project.name}: ${project.linkLabel}">${project.linkLabel}</a>`)
                + (project.codeHref
                    ? `<a href="${project.codeHref}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="Código de ${project.name} en GitHub">GitHub</a>`
                    : '');

            article.innerHTML = `
                <div class="project-header">
                    <div class="project-info">
                        <h3 class="project-title">
                            ${project.name}
                            <span class="stars">${project.status}</span>
                        </h3>
                        <p class="project-desc">${project.description}</p>
                    </div>
                    <div class="project-actions">
                        ${projectAction}
                        <button class="project-toggle" type="button" aria-expanded="false" aria-controls="${detailsId}">
                            <span>Ver detalles</span><span aria-hidden="true">+</span>
                        </button>
                    </div>
                </div>
                <div class="project-details" id="${detailsId}">
                    <div class="detail-block">
                        <span class="detail-label">Objetivo</span>
                        <p class="detail-content">${project.goal}</p>
                    </div>
                    <div class="detail-block">
                        <span class="detail-label">Stack Tecnológico</span>
                        <p class="detail-content">${project.tech}</p>
                    </div>
                    <div class="detail-block">
                        <span class="detail-label">Características Clave</span>
                        <p class="detail-content">${project.features}</p>
                    </div>
                    <div class="detail-block">
                        <span class="detail-label">Estado / Resultado</span>
                        <p class="detail-content">${project.result}</p>
                    </div>
                </div>
            `;

            const toggle = article.querySelector('.project-toggle');
            toggle.addEventListener('click', () => {
                document.querySelectorAll('.project-item.expanded').forEach(item => {
                    if (item !== article) {
                        item.classList.remove('expanded');
                        const otherToggle = item.querySelector('.project-toggle');
                        if (otherToggle) {
                            otherToggle.setAttribute('aria-expanded', 'false');
                            otherToggle.querySelector('span:first-child').textContent = 'Ver detalles';
                            otherToggle.querySelector('span:last-child').textContent = '+';
                        }
                    }
                });
                article.classList.toggle('expanded');
                const expanded = article.classList.contains('expanded');
                toggle.setAttribute('aria-expanded', String(expanded));
                toggle.querySelector('span:first-child').textContent = expanded ? 'Ocultar detalles' : 'Ver detalles';
                toggle.querySelector('span:last-child').textContent = expanded ? '−' : '+';
            });

            projectsContainer.appendChild(article);
            setTimeout(() => observer.observe(article), 50);
        });
    }
});
