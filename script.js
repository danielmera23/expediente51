document.addEventListener('DOMContentLoaded', () => {




    // ==== SECUENCIA DE LA PANTALLA DE CARGA (VERSIÓN PUERTAS ÉPICAS) ====
    const loader = document.getElementById('loader');
    if (loader) {
        const loaderTopPanel = document.getElementById('loader-top');
        const loaderBottomPanel = document.getElementById('loader-bottom');
        const progressBar = document.querySelector('.progress-bar-inner');
        const percentage = document.querySelector('.loader-percentage');
        const status = document.querySelector('.loader-status');

        const tl = gsap.timeline();
        let counter = { value: 0 };

        // Fase 1: Animación de la UI de carga
        tl.to(progressBar, { width: '100%', duration: 3, ease: 'power2.out' })
            .to(counter, { value: 100, duration: 3, ease: 'power2.out', onUpdate: () => { percentage.textContent = `${Math.floor(counter.value)}%`; } }, "<")
            .set(status, { textContent: 'Descifrando protocolos...' }, ">-2.5")
            .set(status, { textContent: 'Estableciendo enlace cuántico...' }, ">-1.5")
            .set(status, { textContent: 'Acceso Concedido' }, ">-0.5");

        // Fase 2: Desvanecemos la UI de carga (el #loader)
        tl.to(loader, {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                loader.style.display = 'none'; // Desaparece
            }
        });

        // Fase 3: Las puertas (que estaban debajo) ahora son visibles y se abren
        tl.to(loaderTopPanel, {
            y: '-100%', // Se mueve hacia arriba
            duration: 1,
            ease: 'power3.inOut'
        }, "-=0.3") // Se solapa un poco con la animación anterior para que sea fluido
            .to(loaderBottomPanel, {
                y: '100%', // Se mueve hacia abajo
                duration: 1,
                ease: 'power3.inOut'
            }, "<"); // Empiezan a la vez
    }

    // --- (Aquí va el resto de tu código JS: cinta de testimonios, galería, etc.) ---
    // ...


    const scrollers = document.querySelectorAll(".scroller");
    if (scrollers.length > 0) {
        addAnimation();
    }
    function addAnimation() {
        scrollers.forEach((scroller) => {
            scroller.setAttribute("data-animated", true);
            const scrollerInner = scroller.querySelector(".scroller__inner");
            const scrollerContent = Array.from(scrollerInner.children);
            scrollerContent.forEach((item) => {
                const duplicatedItem = item.cloneNode(true);
                duplicatedItem.setAttribute("aria-hidden", true);
                scrollerInner.appendChild(duplicatedItem);
            });
        });
    }

    // --- GALERÍA Y LIGHTBOX ---
    if (document.querySelector('.gallery-grid')) {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxVideo = document.getElementById('lightbox-video');
        const lightboxCaption = document.getElementById('lightbox-caption-text');
        const lightboxLink = document.getElementById('lightbox-link');
        const galleryItems = document.querySelectorAll('.gallery-item');
        const closeBtn = document.querySelector('.lightbox-close');

        function openLightbox(item) {
            const caption = item.querySelector('.gallery-caption').textContent;
            const videoSrc = item.dataset.videoSrc;
            const linkSrc = item.dataset.linkSrc;

            lightbox.classList.add('active');
            lightboxCaption.textContent = caption;

            if (linkSrc) {
                lightboxLink.href = linkSrc;
                lightboxLink.style.display = 'inline-block';
            } else {
                lightboxLink.style.display = 'none';
            }

            if (videoSrc) {
                lightboxImg.style.display = 'none';
                lightboxVideo.style.display = 'block';
                lightboxVideo.src = videoSrc;
                lightboxVideo.play().catch(e => console.log("Autoplay bloqueado."));
            } else {
                lightboxVideo.style.display = 'none';
                lightboxImg.style.display = 'block';
                lightboxImg.src = item.querySelector('img').src;
            }
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            lightboxVideo.pause();
            lightboxVideo.src = '';
        }

        galleryItems.forEach(item => item.addEventListener('click', () => openLightbox(item)));
        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) { closeLightbox(); }
        });
    }

    // --- ANIMACIONES GSAP  ---
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);


        if (document.querySelector('#hero-section')) {

            gsap.to(".reveal-text", {
                opacity: 1, y: 0, duration: 1, stagger: 0.3,
                ease: "power3.out", delay: 0.5
            });


            const dualColumns = document.querySelectorAll('.dual-column');
            if (dualColumns.length > 0) {
                gsap.from(dualColumns, {
                    opacity: 0,
                    y: 50,
                    duration: 1,
                    ease: 'power3.out',
                    stagger: 0.3,
                    scrollTrigger: {
                        trigger: '#info-section',
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    }
                });
            }
        }

        // -- Animaciones para la página de INGENIERÍA (ingenieria.html) --
        if (document.querySelector('.tech-section')) {
            gsap.from('.page-title h1, .page-title p', {
                opacity: 0, y: 20, duration: 0.8, stagger: 0.2,
                ease: 'power3.out'
            });
            gsap.utils.toArray('.tech-section').forEach(section => {
                const image = section.querySelector('.tech-image');
                const text = section.querySelector('.tech-description');
                const fromLeft = { x: -100, opacity: 0 };
                const fromRight = { x: 100, opacity: 0 };
                const imgAnim = section.classList.contains('reverse') ? fromRight : fromLeft;
                const textAnim = section.classList.contains('reverse') ? fromLeft : fromRight;

                gsap.from(image, {
                    ...imgAnim, duration: 1, ease: 'power3.out',
                    scrollTrigger: { trigger: section, start: 'top 85%', toggleActions: 'play none none none' }
                });
                gsap.from(text.children, {
                    ...textAnim, duration: 1, stagger: 0.2, ease: 'power3.out',
                    scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' }
                });
            });
        }
    }





    // --- CONTADOR DE VISITAS    ---
    const counterElement = document.getElementById('visitor-counter');
    if (counterElement) {

        let count = localStorage.getItem('visitorCount');

        if (count === null) {
            count = 1;
        } else {

            count = parseInt(count) + 1;
        }


        localStorage.setItem('visitorCount', count);

        counterElement.innerHTML = `VISITANTE N° <span class="count-number">${count}</span>`;
    }

});
