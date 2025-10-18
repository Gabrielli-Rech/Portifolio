// projects.js - Script para a página de projetos

(() => {
    // Utils
    const $ = sel => document.querySelector(sel);
    const $$ = sel => Array.from(document.querySelectorAll(sel));
    
    // Estado da aplicação
    let state = {
        projects: [],
        filteredProjects: [],
        filters: {
            category: 'all'
        },
        stats: {
            total: 0,
            languages: new Set(),
            stars: 0
        }
    };

    // Cores para linguagens de programação
    const languageColors = {
        'JavaScript': '#f1e05a',
        'TypeScript': '#2b7489',
        'HTML': '#e34c26',
        'CSS': '#563d7c',
        'Python': '#3572A5',
        'Java': '#b07219',
        'PHP': '#4F5D95',
        'C++': '#f34b7d',
        'C#': '#178600',
        'Ruby': '#701516',
        'Swift': '#ffac45',
        'Kotlin': '#F18E33',
        'Go': '#00ADD8',
        'Rust': '#dea584',
        'Shell': '#89e051',
        'Vue': '#2c3e50',
        'React': '#61dafb',
        'Angular': '#dd0031',
        'Dart': '#00B4AB',
        'Elixir': '#6e4a7e',
        'Clojure': '#db5855',
        'Scala': '#c22d40',
        'Haskell': '#5e5086',
        'Lua': '#000080',
        'Perl': '#0298c3',
        'R': '#198CE7',
        'Matlab': '#e16737',
        'Objective-C': '#438eff',
        'Assembly': '#6E4C13',
        'PowerShell': '#012456',
        'Groovy': '#e69f56',
        'Julia': '#a270ba',
        'TeX': '#3D6117'
    };

    /* ========== THEME TOGGLE ========== */
    function initTheme() {
        const body = document.body;
        const themeKey = 'portfolio_theme_v2';
        const themeToggle = $('#themeToggle');
        
        function setTheme(theme) {
            if (theme === 'light') {
                body.classList.add('light');
                $$('.theme-icon').forEach(icon => icon.textContent = '☀️');
                themeToggle.setAttribute('aria-pressed', 'true');
            } else {
                body.classList.remove('light');
                $$('.theme-icon').forEach(icon => icon.textContent = '🌙');
                themeToggle.setAttribute('aria-pressed', 'false');
            }
            localStorage.setItem(themeKey, theme);
        }
        
        const savedTheme = localStorage.getItem(themeKey) || 'dark';
        setTheme(savedTheme);
        
        themeToggle.addEventListener('click', () => {
            const newTheme = body.classList.contains('light') ? 'dark' : 'light';
            setTheme(newTheme);
        });
    }

    /* ========== CARREGAR PROJETOS DO GITHUB ========== */
    async function loadProjects() {
        const username = 'Gabrielli-Rech';
        const loadingSpinner = $('.loading-spinner');
        
        try {
            // Fazer requisição para a API do GitHub
            const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`);
            
            if (!response.ok) {
                throw new Error('Erro ao carregar projetos do GitHub');
            }
            
            const repos = await response.json();
            
            // Filtrar e processar repositórios
            const projects = repos
                .filter(repo => !repo.fork && !repo.archived) // Excluir forks e arquivados
                .map(repo => ({
                    id: repo.id,
                    name: repo.name,
                    full_name: repo.full_name,
                    description: repo.description || 'Sem descrição disponível',
                    html_url: repo.html_url,
                    homepage: repo.homepage,
                    language: repo.language,
                    stargazers_count: repo.stargazers_count,
                    forks_count: repo.forks_count,
                    updated_at: repo.updated_at,
                    created_at: repo.created_at,
                    topics: repo.topics || [],
                    size: repo.size,
                    has_wiki: repo.has_wiki,
                    has_pages: repo.has_pages,
                    license: repo.license?.name,
                    default_branch: repo.default_branch
                }))
                .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)); // Ordenar por data de atualização
            
            state.projects = projects;
            state.filteredProjects = projects;
            
            // Calcular estatísticas
            calculateStats();
            
            // Renderizar projetos
            renderProjects();
            renderStats();
            
            // Esconder spinner
            if (loadingSpinner) {
                loadingSpinner.style.display = 'none';
            }
            
        } catch (error) {
            console.error('Erro ao carregar projetos:', error);
            showError('Erro ao carregar projetos. Tente novamente mais tarde.');
        }
    }

    /* ========== CALCULAR ESTATÍSTICAS ========== */
    function calculateStats() {
        const stats = {
            total: state.projects.length,
            languages: new Set(),
            stars: 0
        };
        
        state.projects.forEach(project => {
            stats.stars += project.stargazers_count;
            if (project.language) {
                stats.languages.add(project.language);
            }
        });
        
        state.stats = stats;
    }

    /* ========== RENDERIZAR ESTATÍSTICAS ========== */
    function renderStats() {
        $('#total-projects').textContent = state.stats.total;
        $('#total-languages').textContent = state.stats.languages.size;
        $('#total-stars').textContent = state.stats.stars;
    }

    /* ========== RENDERIZAR PROJETOS ========== */
    function renderProjects() {
        const grid = $('#projectsGrid');
        if (!grid) return;
        
        grid.innerHTML = '';
        
        if (state.filteredProjects.length === 0) {
            grid.innerHTML = `
                <div class="no-projects" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                    <h3>Nenhum projeto encontrado</h3>
                    <p class="muted">Tente ajustar os filtros para ver mais projetos.</p>
                </div>
            `;
            return;
        }
        
        state.filteredProjects.forEach(project => {
            const projectElement = createProjectCard(project);
            grid.appendChild(projectElement);
        });
    }

    /* ========== CRIAR CARD DE PROJETO ========== */
    function createProjectCard(project) {
        const card = document.createElement('article');
        card.className = 'project-card fade';
        card.setAttribute('data-category', getProjectCategory(project));
        
        const languageColor = project.language ? languageColors[project.language] || '#6c757d' : '#6c757d';
        const updatedDate = new Date(project.updated_at).toLocaleDateString('pt-BR');
        
        card.innerHTML = `
            <div class="project-header">
                ${project.stargazers_count > 0 ? `<div class="project-badge">⭐ ${project.stargazers_count}</div>` : ''}
                <h3 class="project-title">${escapeHtml(project.name)}</h3>
                <p class="project-description">${escapeHtml(project.description)}</p>
            </div>
            
            <div class="project-body">
                <div class="project-meta">
                    <div class="project-language">
                        ${project.language ? `
                            <span class="language-color" style="background-color: ${languageColor}"></span>
                            ${project.language}
                        ` : 'Sem linguagem'}
                    </div>
                    <div class="project-stats">
                        <span title="Forks">🍴 ${project.forks_count}</span>
                        <span title="Atualizado em">🕒 ${updatedDate}</span>
                    </div>
                </div>
                
                ${project.topics.length > 0 ? `
                    <div class="project-tech">
                        ${project.topics.slice(0, 3).map(topic => 
                            `<span class="tech-tag">${escapeHtml(topic)}</span>`
                        ).join('')}
                        ${project.topics.length > 3 ? `<span class="tech-tag">+${project.topics.length - 3}</span>` : ''}
                    </div>
                ` : ''}
                
                <div class="project-actions">
                    <a href="${project.html_url}" 
                       target="_blank" 
                       rel="noopener noreferrer" 
                       class="btn-outline btn-sm"
                       aria-label="Ver código do projeto ${project.name} no GitHub">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
                        </svg>
                        Código
                    </a>
                    <button class="btn-ghost btn-sm view-details" 
                            data-project-id="${project.id}"
                            aria-label="Ver detalhes do projeto ${project.name}">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                            <path fill-rule="evenodd" d="M1.5 8a6.5 6.5 0 1113 0 6.5 6.5 0 01-13 0zM8 0a8 8 0 100 16A8 8 0 008 0zM6.379 5.227A.25.25 0 006 5.442v5.117a.25.25 0 00.379.214l4.264-2.559a.25.25 0 000-.428L6.379 5.227z"/>
                        </svg>
                        Detalhes
                    </button>
                </div>
            </div>
        `;
        
        // Adicionar evento de clique para o botão de detalhes
        const detailsBtn = card.querySelector('.view-details');
        detailsBtn.addEventListener('click', () => openProjectModal(project));
        
        return card;
    }

    /* ========== DETERMINAR CATEGORIA DO PROJETO ========== */
    function getProjectCategory(project) {
        const name = project.name.toLowerCase();
        const language = (project.language || '').toLowerCase();
        const topics = project.topics.map(t => t.toLowerCase());
        
        // Verificar por palavras-chave no nome, linguagem e tópicos
        if (language.includes('java') || topics.includes('java') || name.includes('java')) {
            return 'java';
        }
        if (language.includes('python') || topics.includes('python') || name.includes('python')) {
            return 'python';
        }
        if (language.includes('php') || topics.includes('php') || name.includes('php')) {
            return 'php';
        }
        if (topics.includes('mobile') || name.includes('mobile') || name.includes('android') || name.includes('ios')) {
            return 'mobile';
        }
        if (language.includes('html') || language.includes('css') || language.includes('javascript') || 
            language.includes('typescript') || topics.includes('web') || name.includes('web')) {
            return 'web';
        }
        
        return 'other';
    }

    /* ========== FILTRAR PROJETOS ========== */
    function initFilters() {
        const filterButtons = $$('.filter-btn');
        
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Atualizar botões ativos
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Aplicar filtro
                const filter = btn.dataset.filter;
                state.filters.category = filter;
                applyFilters();
            });
        });
    }

    function applyFilters() {
        const { category } = state.filters;
        
        if (category === 'all') {
            state.filteredProjects = state.projects;
        } else {
            state.filteredProjects = state.projects.filter(project => 
                getProjectCategory(project) === category
            );
        }
        
        renderProjects();
        
        // Animar cards
        setTimeout(() => {
            $$('.project-card').forEach((card, index) => {
                card.style.animationDelay = `${index * 0.1}s`;
                card.classList.add('in-view');
            });
        }, 100);
    }

    /* ========== MODAL DE DETALHES ========== */
    function openProjectModal(project) {
        const modal = $('#projectModal');
        const modalBody = $('#modalBody');
        const modalTitle = $('#modal-title');
        
        if (!modal || !modalBody) return;
        
        const languageColor = project.language ? languageColors[project.language] || '#6c757d' : '#6c757d';
        const createdDate = new Date(project.created_at).toLocaleDateString('pt-BR');
        const updatedDate = new Date(project.updated_at).toLocaleDateString('pt-BR');
        
        modalTitle.textContent = project.name;
        modalBody.innerHTML = `
            <div class="modal-project-header">
                <div class="modal-project-info">
                    <h3 style="margin: 0 0 0.5rem 0; color: var(--text);">${escapeHtml(project.name)}</h3>
                    <p class="muted" style="margin: 0;">${escapeHtml(project.description)}</p>
                    
                    <div class="modal-project-stats">
                        <div class="modal-stat">
                            <span class="modal-stat-number">${project.stargazers_count}</span>
                            <span class="modal-stat-label">Stars</span>
                        </div>
                        <div class="modal-stat">
                            <span class="modal-stat-number">${project.forks_count}</span>
                            <span class="modal-stat-label">Forks</span>
                        </div>
                        <div class="modal-stat">
                            <span class="modal-stat-number">${project.size} KB</span>
                            <span class="modal-stat-label">Tamanho</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="modal-project-description">
                <p>${escapeHtml(project.description || 'Este projeto não possui uma descrição detalhada.')}</p>
            </div>
            
            <div class="modal-details-grid">
                <div class="detail-section">
                    <h3>Linguagem Principal</h3>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        ${project.language ? `
                            <span class="language-color" style="background-color: ${languageColor}; width: 16px; height: 16px; border-radius: 50%;"></span>
                            <span>${project.language}</span>
                        ` : '<span class="muted">Não especificada</span>'}
                    </div>
                </div>
                
                <div class="detail-section">
                    <h3>Data de Criação</h3>
                    <p>${createdDate}</p>
                </div>
                
                <div class="detail-section">
                    <h3>Última Atualização</h3>
                    <p>${updatedDate}</p>
                </div>
                
                ${project.license ? `
                <div class="detail-section">
                    <h3>Licença</h3>
                    <p>${project.license}</p>
                </div>
                ` : ''}
                
                ${project.default_branch ? `
                <div class="detail-section">
                    <h3>Branch Principal</h3>
                    <p>${project.default_branch}</p>
                </div>
                ` : ''}
            </div>
            
            ${project.topics.length > 0 ? `
            <div class="detail-section">
                <h3>Tecnologias & Tópicos</h3>
                <div class="modal-tech-tags">
                    ${project.topics.map(topic => 
                        `<span class="modal-tech-tag">${escapeHtml(topic)}</span>`
                    ).join('')}
                </div>
            </div>
            ` : ''}
            
            <div class="modal-actions">
                <a href="${project.html_url}" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   class="btn-primary"
                   aria-label="Ver repositório do projeto ${project.name} no GitHub">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
                    </svg>
                    Ver no GitHub
                </a>
                
                ${project.homepage ? `
                <a href="${project.homepage}" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   class="btn-outline"
                   aria-label="Ver demo ao vivo do projeto ${project.name}">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path fill-rule="evenodd" d="M4.5 2A2.5 2.5 0 002 4.5v7A2.5 2.5 0 004.5 14h7a2.5 2.5 0 002.5-2.5v-7A2.5 2.5 0 0011.5 2h-7zM3 4.5A1.5 1.5 0 014.5 3h7A1.5 1.5 0 0113 4.5v7a1.5 1.5 0 01-1.5 1.5h-7A1.5 1.5 0 013 11.5v-7zM5.5 6a.5.5 0 00-.5.5v3a.5.5 0 00.5.5h5a.5.5 0 00.5-.5v-3a.5.5 0 00-.5-.5h-5z"/>
                    </svg>
                    Ver Demo
                </a>
                ` : ''}
            </div>
        `;
        
        // Abrir modal
        modal.setAttribute('aria-hidden', 'false');
        
        // Focar no primeiro link do modal
        setTimeout(() => {
            const firstLink = modal.querySelector('a');
            if (firstLink) firstLink.focus();
        }, 100);
    }

    function initModal() {
        const modal = $('#projectModal');
        const closeBtn = $('#closeModal');
        
        if (!modal || !closeBtn) return;
        
        // Fechar modal
        closeBtn.addEventListener('click', () => {
            modal.setAttribute('aria-hidden', 'true');
        });
        
        // Fechar com ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
                modal.setAttribute('aria-hidden', 'true');
            }
        });
        
        // Fechar ao clicar fora
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    /* ========== UTILITÁRIOS ========== */
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function showError(message) {
        const grid = $('#projectsGrid');
        if (grid) {
            grid.innerHTML = `
                <div class="error-message" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                    <h3>😕 Ops, algo deu errado</h3>
                    <p class="muted">${message}</p>
                    <button class="btn-primary" onclick="location.reload()">Tentar Novamente</button>
                </div>
            `;
        }
    }

    /* ========== ANO ATUAL ========== */
    function initYear() {
        const yearElement = $('#year');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }

    /* ========== INICIALIZAÇÃO ========== */
    document.addEventListener('DOMContentLoaded', () => {
        initTheme();
        initYear();
        initFilters();
        initModal();
        loadProjects();
        
        // Inicializar animações de scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, { threshold: 0.1 });
        
        // Observar elementos com classe fade
        setTimeout(() => {
            $$('.fade').forEach(el => observer.observe(el));
        }, 500);
    });

})();
