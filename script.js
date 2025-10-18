// ---------------------------
//  Script principal melhorado
//  Inclui: 
//    - theme toggle
//    - typing effect
//    - scroll animations
//    - particles
//    - terminal interativo
//    - modals
//    - performance optimizations
// ---------------------------
(() => {
    // Utils
    const $ = sel => document.querySelector(sel);
    const $$ = sel => Array.from(document.querySelectorAll(sel));
    
    // Debounce para performance
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /* ========== THEME TOGGLE ========== */
    const body = document.body;
    const themeKey = 'portfolio_theme_v2';
    
    function setTheme(theme) {
        if (theme === 'light') {
            body.classList.add('light');
            $$('.theme-icon').forEach(icon => icon.textContent = '☀️');
            $$('#themeToggle, #themeToggle2').forEach(btn => btn.setAttribute('aria-pressed', 'true'));
        } else {
            body.classList.remove('light');
            $$('.theme-icon').forEach(icon => icon.textContent = '🌙');
            $$('#themeToggle, #themeToggle2').forEach(btn => btn.setAttribute('aria-pressed', 'false'));
        }
        localStorage.setItem(themeKey, theme);
        
        // Atualizar partículas se necessário
        if (window.particleSystem) {
            window.particleSystem.updateTheme();
        }
    }
    
    // Inicializar tema
    const savedTheme = localStorage.getItem(themeKey) || 'dark';
    setTheme(savedTheme);
    
    // Event listeners para toggle
    $('#themeToggle')?.addEventListener('click', () => {
        const newTheme = body.classList.contains('light') ? 'dark' : 'light';
        setTheme(newTheme);
    });
    
    $('#themeToggle2')?.addEventListener('click', () => {
        const newTheme = body.classList.contains('light') ? 'dark' : 'light';
        setTheme(newTheme);
    });

    /* ========== ANO ATUAL ========== */
    const currentYear = new Date().getFullYear();
    $$('#year, #year2').forEach(el => {
        if (el) el.textContent = currentYear;
    });

    /* ========== TYPING EFFECT ========== */
    function initTypingEffect() {
        const target = $('#typeTarget');
        if (!target) return;
        
        const phrases = [
            "Front-end: HTML, CSS, JavaScript",
            "Back-end: PHP • MySQL",
            "Estudante de ADS 👩‍💻",
            "Transformando café em código ☕"
        ];
        
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isPaused = false;
        
        function type() {
            if (isPaused) return;
            
            const currentPhrase = phrases[phraseIndex];
            
            if (!isDeleting) {
                // Digitando
                target.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                
                if (charIndex === currentPhrase.length) {
                    isPaused = true;
                    setTimeout(() => {
                        isPaused = false;
                        isDeleting = true;
                        setTimeout(type, 100);
                    }, 1500);
                    return;
                }
            } else {
                // Apagando
                target.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                
                if (charIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                }
            }
            
            const typeSpeed = isDeleting ? 50 : 100;
            setTimeout(type, typeSpeed);
        }
        
        // Iniciar efeito
        setTimeout(type, 1000);
    }

    /* ========== SCROLL ANIMATIONS ========== */
    function initScrollAnimations() {
        const faders = $$('.fade');
        const sliders = $$('.slide-in');
        
        const appearOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        };
        
        const appearOnScroll = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    appearOnScroll.unobserve(entry.target);
                }
            });
        }, appearOptions);
        
        faders.forEach(fader => {
            appearOnScroll.observe(fader);
        });
        
        sliders.forEach(slider => {
            appearOnScroll.observe(slider);
        });
    }

    /* ========== PARTICLE SYSTEM ========== */
    function initParticles() {
        const canvas = $('#bg-canvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        
        // Configuração de partículas
        const particleCount = Math.floor((width * height) / 15000);
        const particles = [];
        
        // Classe de partícula
        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 0.25;
                this.color = body.classList.contains('light') 
                    ? `rgba(79, 70, 229, ${Math.random() * 0.3 + 0.1})`
                    : `hsla(${Math.random() * 50 + 210}, 70%, 60%, ${Math.random() * 0.3 + 0.1})`;
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                // Rebater nas bordas
                if (this.x < 0 || this.x > width) this.speedX *= -1;
                if (this.y < 0 || this.y > height) this.speedY *= -1;
            }
            
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }
        
        // Criar partículas
        function createParticles() {
            particles.length = 0;
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }
        
        // Animação
        function animate() {
            ctx.clearRect(0, 0, width, height);
            
            // Atualizar e desenhar partículas
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            
            // Conectar partículas próximas
            connectParticles();
            
            requestAnimationFrame(animate);
        }
        
        // Conectar partículas
        function connectParticles() {
            const maxDistance = 150;
            
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < maxDistance) {
                        const opacity = 1 - (distance / maxDistance);
                        ctx.beginPath();
                        ctx.strokeStyle = body.classList.contains('light') 
                            ? `rgba(79, 70, 229, ${opacity * 0.2})`
                            : `rgba(124, 92, 255, ${opacity * 0.2})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        }
        
        // Redimensionar
        function handleResize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            createParticles();
        }
        
        // Inicializar
        createParticles();
        animate();
        
        // Event listeners
        window.addEventListener('resize', debounce(handleResize, 250));
        
        // Expor para atualização de tema
        window.particleSystem = {
            updateTheme: () => {
                particles.forEach(particle => {
                    particle.color = body.classList.contains('light') 
                        ? `rgba(79, 70, 229, ${Math.random() * 0.3 + 0.1})`
                        : `hsla(${Math.random() * 50 + 210}, 70%, 60%, ${Math.random() * 0.3 + 0.1})`;
                });
            }
        };
    }

    /* ========== PARALLAX EFFECT ========== */
    function initParallax() {
        const hero = $('.hero');
        if (!hero) return;
        
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            
            const moveX = (clientX - innerWidth / 2) / innerWidth * 20;
            const moveY = (clientY - innerHeight / 2) / innerHeight * 10;
            
            hero.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
        });
        
        hero.addEventListener('mouseleave', () => {
            hero.style.transform = 'translate3d(0, 0, 0)';
        });
    }

    /* ========== INTERACTIVE TERMINAL ========== */
    function initTerminal() {
        const terminalModal = $('#terminalModal');
        const openButtons = $$('#openTerminal, #openTerminalFooter');
        const closeButton = $('#closeTerminal');
        const terminalForm = $('#terminalForm');
        const terminalBody = $('#terminalBody');
        const terminalInput = $('#terminalInput');
        
        if (!terminalModal) return;
        
        // Comandos disponíveis
        const commands = {
            help: () => `<div class="terminal-line"><span class="muted">Comandos disponíveis:</span></div>
                         <div class="terminal-line"><span class="code">help</span> - Mostra esta ajuda</div>
                         <div class="terminal-line"><span class="code">about</span> - Sobre mim</div>
                         <div class="terminal-line"><span class="code">projects</span> - Ver projetos</div>
                         <div class="terminal-line"><span class="code">contact</span> - Informações de contato</div>
                         <div class="terminal-line"><span class="code">theme</span> - Alternar tema claro/escuro</div>
                         <div class="terminal-line"><span class="code">clear</span> - Limpar terminal</div>`,
            
            about: () => `<div class="terminal-line">Olá! Sou Gabrielli Rech, desenvolvedora de software.</div>
                         <div class="terminal-line">Estudante de Análise e Desenvolvimento de Sistemas e técnica em informática.</div>
                         <div class="terminal-line">Apaixonada por resolver problemas e criar experiências digitais incríveis.</div>`,
            
            projects: () => `<div class="terminal-line">Abrindo página de projetos...</div>
                            <div class="terminal-line">Redirecionando em 2 segundos...</div>
                            <script>setTimeout(() => window.location.href = 'projects.html', 2000)</script>`,
            
            contact: () => `<div class="terminal-line"><span class="muted">Email:</span> <a href="mailto:gabriellirech78@gmail.com" class="link">gabriellirech78@gmail.com</a></div>
                           <div class="terminal-line"><span class="muted">LinkedIn:</span> <a href="https://www.linkedin.com/in/gabrielli-rech-721524278/" target="_blank" class="link">Gabrielli Rech</a></div>
                           <div class="terminal-line"><span class="muted">GitHub:</span> <a href="https://github.com/Gabrielli-Rech" target="_blank" class="link">Gabrielli-Rech</a></div>`,
            
            theme: () => {
                const newTheme = body.classList.contains('light') ? 'dark' : 'light';
                setTheme(newTheme);
                return `<div class="terminal-line">Tema alterado para <strong>${newTheme}</strong></div>`;
            },
            
            clear: () => {
                terminalBody.innerHTML = '';
                return '';
            },
            
            default: (cmd) => `<div class="terminal-line">Comando não encontrado: <span class="code">${escapeHtml(cmd)}</span>. Digite <span class="code">help</span> para ver comandos disponíveis.</div>`
        };
        
        // Adicionar linha ao terminal
        function appendTerminalLine(content, isCommand = false) {
            const line = document.createElement('div');
            line.className = 'terminal-line';
            line.innerHTML = isCommand ? `<span class="code">$ ${escapeHtml(content)}</span>` : content;
            terminalBody.appendChild(line);
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }
        
        // Processar comando
        function processCommand(input) {
            const command = input.trim().toLowerCase();
            if (!command) return;
            
            appendTerminalLine(command, true);
            
            const response = commands[command] ? commands[command]() : commands.default(command);
            if (response) {
                appendTerminalLine(response);
            }
        }
        
        // Escapar HTML
        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }
        
        // Abrir terminal
        function openTerminal() {
            terminalModal.classList.add('open');
            terminalModal.setAttribute('aria-hidden', 'false');
            setTimeout(() => terminalInput.focus(), 100);
        }
        
        // Fechar terminal
        function closeTerminal() {
            terminalModal.classList.remove('open');
            terminalModal.setAttribute('aria-hidden', 'true');
            terminalInput.value = '';
        }
        
        // Event listeners
        openButtons.forEach(btn => {
            btn.addEventListener('click', openTerminal);
        });
        
        closeButton.addEventListener('click', closeTerminal);
        
        terminalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = terminalInput.value.trim();
            processCommand(input);
            terminalInput.value = '';
        });
        
        // Fechar com ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && terminalModal.classList.contains('open')) {
                closeTerminal();
            }
        });
        
        // Fechar ao clicar fora
        terminalModal.addEventListener('click', (e) => {
            if (e.target === terminalModal) {
                closeTerminal();
            }
        });
    }

    /* ========== PROJECT MODAL ========== */
    function initProjectModal() {
        const modal = $('#projModal');
        const closeButton = $('#closeProj');
        const content = $('#projContent');
        const viewButtons = $$('.view-more');
        
        if (!modal) return;
        
        // Dados dos projetos (em um cenário real, isso viria de uma API ou JSON)
        const projects = {
            'titan-fit': {
                title: 'Titan Fit',
                description: 'Sistema completo de gestão para academias desenvolvido com PHP e MySQL.',
                details: 'O Titan Fit é uma solução completa para gerenciamento de academias, incluindo cadastro de alunos, controle de planos, agendamento de treinos e geração de relatórios.',
                technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
                links: {
                    github: 'https://github.com/Gabrielli-Rech/Titan-Fit',
                    demo: '#'
                }
            }
            // Adicione mais projetos conforme necessário
        };
        
        // Abrir modal
        function openModal(projectId) {
            const project = projects[projectId];
            if (!project) return;
            
            content.innerHTML = `
                <h2>${project.title}</h2>
                <p class="muted">${project.description}</p>
                <p>${project.details}</p>
                
                <div class="tech-tags">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                
                <div class="project-links">
                    ${project.links.github ? `<a href="${project.links.github}" target="_blank" class="btn-outline">Ver no GitHub</a>` : ''}
                    ${project.links.demo ? `<a href="${project.links.demo}" target="_blank" class="btn-primary">Ver Demo</a>` : ''}
                </div>
            `;
            
            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
        }
        
        // Fechar modal
        function closeModal() {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
        }
        
        // Event listeners
        viewButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const projectId = btn.dataset.project || 'titan-fit';
                openModal(projectId);
            });
        });
        
        closeButton.addEventListener('click', closeModal);
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // Fechar com ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('open')) {
                closeModal();
            }
        });
    }

    /* ========== LAZY LOADING ========== */
    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const lazyImageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const lazyImage = entry.target;
                        lazyImage.src = lazyImage.dataset.src;
                        lazyImage.classList.add('loaded');
                        lazyImageObserver.unobserve(lazyImage);
                    }
                });
            });
            
            $$('img[data-src]').forEach(img => {
                lazyImageObserver.observe(img);
            });
        }
    }

    /* ========== SMOOTH SCROLL ========== */
    function initSmoothScroll() {
        $$('a[href^="#"]').forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                if (href === '#') return;
                
                const target = $(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    /* ========== INITIALIZATION ========== */
    document.addEventListener('DOMContentLoaded', () => {
        initTypingEffect();
        initScrollAnimations();
        initParticles();
        initParallax();
        initTerminal();
        initProjectModal();
        initLazyLoading();
        initSmoothScroll();
        
        // Adicionar classe loaded ao body para transições CSS
        setTimeout(() => {
            document.body.classList.add('loaded');
        }, 100);
    });

})();
