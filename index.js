// JavaScript para o site Rafa Tour

document.addEventListener('DOMContentLoaded', function() {
    // ========== MENU MOBILE ==========
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }
    
    // Fechar menu ao clicar em um link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.querySelector('i').classList.add('fa-bars');
            menuToggle.querySelector('i').classList.remove('fa-times');
        });
    });
    
    // ========== SLIDER HERO ==========
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    // Função para mostrar slide
    function showSlide(index) {
        // Remove active de todos os slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Adiciona active ao slide atual
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    // Eventos dos botões
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % totalSlides;
            showSlide(currentSlide);
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            showSlide(currentSlide);
        });
    }
    
    // Eventos dos dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
    
    // Auto-play do slider
    let slideInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }, 5000);
    
    // Pausar auto-play ao interagir
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        sliderContainer.addEventListener('mouseleave', () => {
            slideInterval = setInterval(() => {
                currentSlide = (currentSlide + 1) % totalSlides;
                showSlide(currentSlide);
            }, 5000);
        });
    }
    
    // ========== TABS DE PACOTES ==========
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Remove active de todos os botões e panes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            // Adiciona active ao botão clicado
            btn.classList.add('active');
            
            // Mostra o pane correspondente
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // ========== SCROLL SUAVE ==========
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Calcula a posição considerando o header fixo
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========== ANIMAÇÃO AO SCROLL ==========
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    const animateElements = document.querySelectorAll('.destination-card, .about-card, .testimonial-card');
    animateElements.forEach(el => observer.observe(el));
    
    // ========== FORMULÁRIO DE CONTATO ==========
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validação básica
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            
            if (!name || !email) {
                alert('Por favor, preencha pelo menos seu nome e e-mail!');
                return;
            }
            
            // Simulação de envio
            const submitBtn = this.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            // Simula delay de envio
            setTimeout(() => {
                alert(' Oba! Sua mensagem foi enviada! Em breve nossa equipe entrará em contato para planejar sua aventura!');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
    
    // ========== NEWSLETTER ==========
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (!email || !email.includes('@')) {
                emailInput.style.borderColor = '#ff4757';
                setTimeout(() => {
                    emailInput.style.borderColor = '';
                }, 2000);
                return;
            }
            
            const submitBtn = this.querySelector('button');
            const originalHtml = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            
            setTimeout(() => {
                alert(' Show! Agora você receberá nossas melhores ofertas de viagem!');
                emailInput.value = '';
                submitBtn.innerHTML = originalHtml;
            }, 1000);
        });
    }
    
    // ========== HEADER SCROLL EFFECT ==========
    let lastScroll = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Efeito de sombra ao descer
        if (currentScroll > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 188, 212, 0.15)';
            header.style.padding = '10px 0';
        } else {
            header.style.boxShadow = 'var(--shadow)';
            header.style.padding = '16px 0';
        }
        
        // Esconder/mostrar header no scroll
        if (currentScroll > lastScroll && currentScroll > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
    
    // ========== CONTADOR DE PREÇO DINÂMICO ==========
    function updatePriceDisplay() {
        const priceElements = document.querySelectorAll('.price-value');
        
        priceElements.forEach(element => {
            const originalPrice = element.textContent.replace('R$ ', '');
            const priceNumber = parseFloat(originalPrice);
            
            // Adiciona efeito de "piscar" ao passar o mouse
            element.addEventListener('mouseenter', function() {
                const pixPrice = (priceNumber * 0.9).toFixed(0);
                this.textContent = `R$ ${pixPrice}`;
                this.parentElement.querySelector('.price-details').textContent = 'Preço PIX!';
            });
            
            element.addEventListener('mouseleave', function() {
                this.textContent = `R$ ${originalPrice}`;
                const details = this.parentElement.querySelector('.price-details');
                if (priceNumber === 189) {
                    details.textContent = 'Em até 6x sem juros';
                } else if (priceNumber === 449) {
                    details.textContent = 'PIX com 10% off';
                } else if (priceNumber === 329) {
                    details.textContent = 'À vista no PIX: R$ 296';
                }
            });
        });
    }
    
    updatePriceDisplay();
    
    // ========== DESTAQUE DE SEÇÃO ATIVA NO MENU ==========
    const sections = document.querySelectorAll('section[id]');
    
    function highlightMenuOnScroll() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightMenuOnScroll);
    
    // ========== ANIMAÇÃO DE DIGITAÇÃO NO SLIDER ==========
    function typeWriterEffect(element, text, speed = 50) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // Aplicar efeito de digitação no primeiro slide
    if (slides.length > 0) {
        const firstSlideTitle = slides[0].querySelector('.slide-title');
        const originalText = firstSlideTitle.textContent;
        
        // Reset para aplicar efeito
        firstSlideTitle.textContent = '';
        
        // Aplicar efeito quando o slide estiver ativo
        const slideObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && entry.target.classList.contains('active')) {
                    typeWriterEffect(firstSlideTitle, originalText, 60);
                }
            });
        }, { threshold: 0.5 });
        
        slideObserver.observe(slides[0]);
    }
    
    // ========== FUNÇÃO PARA INICIALIZAR IMAGENS ==========
    function initImages() {
        // ========== CARREGAMENTO DE IMAGENS ==========
        const images = document.querySelectorAll('.slide-img, .destination-img');
        
        images.forEach(img => {
            // Adiciona classe de carregado quando a imagem carrega
            img.addEventListener('load', function() {
                this.classList.add('loaded');
                this.style.opacity = '1';
            });
            
            // Tratamento de erro
            img.addEventListener('error', function() {
                this.classList.add('error');
                console.warn(`Imagem não carregada: ${this.src}`);
            });
            
            // Forçar carregamento se já estiver em cache
            if (img.complete) {
                img.classList.add('loaded');
                img.style.opacity = '1';
            }
        });
        
        // ========== EFEITO PARALLAX NAS IMAGENS DOS CARDS ==========
        window.addEventListener('scroll', function() {
            const destinationImages = document.querySelectorAll('.destination-image');
            const scrolled = window.pageYOffset;
            
            destinationImages.forEach((image, index) => {
                // Efeito parallax mais suave
                const speed = 0.1 + (index * 0.05); // Velocidade diferente para cada card
                const yPos = -(scrolled * speed);
                const img = image.querySelector('.destination-img');
                
                if (img) {
                    img.style.transform = `translateY(${yPos}px) scale(1.1)`;
                }
            });
        });
        
        // ========== PRELOAD DE IMAGENS DO SLIDER ==========
        function preloadSliderImages() {
            const slides = document.querySelectorAll('.slide');
            const imageUrls = [];
            
            slides.forEach(slide => {
                const img = slide.querySelector('.slide-img');
                if (img && img.src) {
                    imageUrls.push(img.src);
                }
            });
            
            // Precarrega as imagens
            imageUrls.forEach(url => {
                const img = new Image();
                img.src = url;
            });
        }
        
        preloadSliderImages();
    }
    
    // Inicializa as imagens
    initImages();
    
    // ========== TOOLTIPS PARA ÍCONES ==========
    const iconElements = document.querySelectorAll('.info-item i, .about-icon i');
    
    iconElements.forEach(icon => {
        const tooltip = document.createElement('span');
        tooltip.className = 'tooltip';
        
        // Definir texto do tooltip baseado no ícone
        if (icon.classList.contains('fa-calendar-alt')) {
            tooltip.textContent = 'Data de saída';
        } else if (icon.classList.contains('fa-clock')) {
            tooltip.textContent = 'Duração';
        } else if (icon.classList.contains('fa-wallet')) {
            tooltip.textContent = 'Preço acessível';
        } else if (icon.classList.contains('fa-bolt')) {
            tooltip.textContent = 'Roteiro dinâmico';
        } else if (icon.classList.contains('fa-users')) {
            tooltip.textContent = 'Para grupos';
        }
        
        icon.parentElement.style.position = 'relative';
        icon.parentElement.appendChild(tooltip);
        
        icon.addEventListener('mouseenter', () => {
            tooltip.style.opacity = '1';
            tooltip.style.visibility = 'visible';
        });
        
        icon.addEventListener('mouseleave', () => {
            tooltip.style.opacity = '0';
            tooltip.style.visibility = 'hidden';
        });
    });
    
    // ========== BOTÃO "VOLTAR AO TOPO" ==========
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'backToTop';
    backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(backToTopBtn);
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    // ========== SIMULAÇÃO DE CARREGAMENTO DE IMAGENS ==========
    function simulateImageLoad() {
        const placeholders = document.querySelectorAll('.image-placeholder');
        
        placeholders.forEach((placeholder, index) => {
            // Simular delay de carregamento
            setTimeout(() => {
                placeholder.style.opacity = '0.5';
                
                setTimeout(() => {
                    placeholder.style.opacity = '1';
                    placeholder.innerHTML = `
                        <i class="fas fa-check-circle"></i>
                        <p>Imagem carregada! (Substitua pela sua)</p>
                        <img src="/imagens/aparecidaDoNorte.jfif" alt="" style="width:100%; height:auto; border-radius:8px; margin-top:10px;">
                        
                    `;
                    placeholder.style.backgroundColor = '#4CAF50';
                }, 500);
            }, index * 300);
        });
    }
    
    // Simular carregamento após 1.5 segundos
    setTimeout(simulateImageLoad, 1500);
    
    // ========== CSS ADICIONAL VIA JS ==========
    const additionalStyles = `
        /* Animações */
        @keyframes fadeInLeft {
            from {
                opacity: 0;
                transform: translateX(-30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes fadeInRight {
            from {
                opacity: 0;
                transform: translateX(30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        /* Menu mobile ativo */
        .nav-menu.active {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background-color: white;
            padding: 20px;
            box-shadow: var(--shadow);
            z-index: 1000;
        }
        
        /* Tooltip */
        .tooltip {
            position: absolute;
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%);
            background-color: var(--cyan);
            color: white;
            padding: 6px 12px;
            border-radius: 6px;
            font-size: 12px;
            white-space: nowrap;
            opacity: 0;
            visibility: hidden;
            transition: var(--transition);
            z-index: 1001;
            margin-bottom: 8px;
        }
        
        .tooltip::after {
            content: '';
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            border-width: 5px;
            border-style: solid;
            border-color: var(--cyan) transparent transparent transparent;
        }
        
        /* Botão voltar ao topo */
        #backToTop {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background-color: var(--cyan);
            color: white;
            border: none;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: var(--transition);
            z-index: 999;
            box-shadow: var(--shadow);
        }
        
        #backToTop.show {
            opacity: 1;
            visibility: visible;
        }
        
        #backToTop:hover {
            background-color: var(--cyan-dark);
            transform: translateY(-3px);
        }
        
        /* Animações de entrada */
        .destination-card, .about-card, .testimonial-card {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .destination-card.animated,
        .about-card.animated,
        .testimonial-card.animated {
            opacity: 1;
            transform: translateY(0);
        }
        
        /* Estilo para tabs ativas */
        .tab-pane {
            display: none;
            animation: fadeIn 0.5s ease;
        }
        
        .tab-pane.active {
            display: block;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        /* Responsividade adicional */
        @media (max-width: 992px) {
            .destinations-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .about-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .slide {
                flex-direction: column;
                text-align: center;
                padding: 20px;
            }
            
            .slide-content {
                max-width: 100%;
                margin-bottom: 30px;
            }
            
            .slide-image {
                width: 80%;
            }
        }
        
        @media (max-width: 768px) {
            .nav-menu {
                display: none;
            }
            
            .menu-toggle {
                display: block;
            }
            
            .destinations-grid {
                grid-template-columns: 1fr;
            }
            
            .about-grid {
                grid-template-columns: 1fr;
            }
            
            .testimonials-grid {
                grid-template-columns: 1fr;
            }
            
            .section-title {
                font-size: 28px;
            }
            
            .contact-wrapper {
                flex-direction: column;
            }
        }
        
        @media (max-width: 480px) {
            .hero-slider {
                height: 350px;
            }
            
            .slide-title {
                font-size: 28px;
            }
            
            .slider-controls {
                padding: 0 20px;
            }
            
            .footer-content {
                grid-template-columns: 1fr;
                gap: 30px;
            }
        }
    `;

    // Adicionar estilos ao documento
    const styleSheet = document.createElement('style');
    styleSheet.textContent = additionalStyles;
    document.head.appendChild(styleSheet);

    // ========== FEATURE DETECTION & POLYFILLS ==========
    // Verificar suporte a smooth scroll
    if (!('scrollBehavior' in document.documentElement.style)) {
        // Carregar polyfill para smooth scroll se necessário
        console.log('Smooth scroll não suportado nativamente');
    }

    // Detectar touch device
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
        document.body.classList.add('touch-device');
    }

    // Suporte para reduzir movimento (preferência de acessibilidade)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches) {
        document.body.classList.add('reduce-motion');
        
        // Remover animações automáticas
        clearInterval(slideInterval);
    }

    // Inicialização final
    console.log(' Rafa Tour - Site carregado com sucesso!');
    console.log(' Recursos ativos: Slider, Tabs, Animações, Formulários');
    console.log(' Responsivo: Sim');
    console.log(' Estilo: Minimalista Ciano & Branco');
});