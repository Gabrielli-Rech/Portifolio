// terminal-enhanced.js - Terminal com comandos expandidos

/* ========== TERMINAL INTERATIVO APRIMORADO ========== */
function initEnhancedTerminal() {
    const terminalModal = $('#terminalModal');
    const openButtons = $$('#openTerminal, #openTerminalFooter');
    const closeButton = $('#closeTerminal');
    const terminalForm = $('#terminalForm');
    const terminalBody = $('#terminalBody');
    const terminalInput = $('#terminalInput');
    
    if (!terminalModal) return;
    
    // Histórico de comandos
    let commandHistory = [];
    let historyIndex = -1;
    let currentInput = '';
    
    // Sistema de arquivos virtual
    const fileSystem = {
        'home': {
            'type': 'directory',
            'content': {
                'sobre.txt': {
                    'type': 'file',
                    'content': `Gabrielli Rech - Desenvolvedora de Software

📍 Porto Alegre, RS, Brasil
🎓 Estudante de Análise e Desenvolvimento de Sistemas
💼 Técnica em Informática
💻 Desenvolvedora Full Stack

"Transformando café em código e ideias em soluções criativas."`
                },
                'skills.md': {
                    'type': 'file',
                    'content': `# Habilidades Técnicas

## Front-end
• HTML5, CSS3, JavaScript
• React, Vue.js
• Responsive Design
• UI/UX Design

## Back-end
• PHP, Java, Python
• MySQL, PostgreSQL
• RESTful APIs
• Node.js

## Ferramentas
• Git, GitHub
• VS Code, Figma
• Docker
• Linux`
                },
                'projetos': {
                    'type': 'directory',
                    'content': {
                        'titan-fit': {
                            'type': 'file',
                            'content': `Titan Fit - Sistema de Gestão para Academias

Tecnologias: PHP, MySQL, HTML, CSS, JavaScript
Descrição: Sistema completo para gerenciamento de academias
Status: 🟢 Concluído
Repositório: https://github.com/Gabrielli-Rech/Titan-Fit`
                        },
                        'portfolio': {
                            'type': 'file',
                            'content': `Portfólio Pessoal

Tecnologias: HTML, CSS, JavaScript
Descrição: Site portfolio com terminal interativo
Status: 🟡 Em desenvolvimento
Repositório: https://github.com/Gabrielli-Rech/portfolio`
                        }
                    }
                },
                'contato': {
                    'type': 'directory',
                    'content': {
                        'email.txt': {
                            'type': 'file',
                            'content': 'gabriellirech78@gmail.com'
                        },
                        'linkedin.txt': {
                            'type': 'file',
                            'content': 'https://www.linkedin.com/in/gabrielli-rech-721524278/'
                        },
                        'github.txt': {
                            'type': 'file',
                            'content': 'https://github.com/Gabrielli-Rech'
                        }
                    }
                }
            }
        }
    };
    
    let currentDirectory = ['home'];
    
    // Comandos disponíveis
    const commands = {
        help: {
            description: 'Mostra esta ajuda',
            execute: () => `
<div class="terminal-line"><span class="muted">Comandos disponíveis:</span></div>
<div class="terminal-line"><span class="code">help</span> - Mostra esta ajuda</div>
<div class="terminal-line"><span class="code">about</span> - Sobre mim</div>
<div class="terminal-line"><span class="code">projects</span> - Ver projetos</div>
<div class="terminal-line"><span class="code">contact</span> - Informações de contato</div>
<div class="terminal-line"><span class="code">skills</span> - Habilidades técnicas</div>
<div class="terminal-line"><span class="code">theme</span> - Alternar tema claro/escuro</div>
<div class="terminal-line"><span class="code">clear</span> - Limpar terminal</div>
<div class="terminal-line"><span class="code">ls</span> - Listar arquivos e diretórios</div>
<div class="terminal-line"><span class="code">cat</span> - Mostrar conteúdo de arquivo</div>
<div class="terminal-line"><span class="code">cd</span> - Navegar entre diretórios</div>
<div class="terminal-line"><span class="code">pwd</span> - Mostrar diretório atual</div>
<div class="terminal-line"><span class="code">date</span> - Mostrar data e hora</div>
<div class="terminal-line"><span class="code">weather</span> - Previsão do tempo (Porto Alegre)</div>
<div class="terminal-line"><span class="code">quote</span> - Citação inspiradora</div>
<div class="terminal-line"><span class="code">matrix</span> - Efeito Matrix</div>
<div class="terminal-line"><span class="code">game</span> - Jogo de adivinhação</div>
<div class="terminal-line"><span class="code">calc</span> - Calculadora simples</div>
<div class="terminal-line"><span class="code">banner</span> - Mostrar banner ASCII</div>
            `
        },
        
        about: {
            description: 'Sobre mim',
            execute: () => `
<div class="terminal-line">👋 Olá! Sou <span class="accent">Gabrielli Rech</span></div>
<div class="terminal-line"></div>
<div class="terminal-line">🎓 <span class="muted">Estudante de</span> Análise e Desenvolvimento de Sistemas</div>
<div class="terminal-line">💼 <span class="muted">Técnica em</span> Informática</div>
<div class="terminal-line">💻 <span class="muted">Desenvolvedora</span> Full Stack</div>
<div class="terminal-line"></div>
<div class="terminal-line">"Programar é mais do que escrever código — é resolver problemas,</div>
<div class="terminal-line">criar experiências e dar vida a ideias."</div>
<div class="terminal-line"></div>
<div class="terminal-line">📍 <span class="muted">Localização:</span> Porto Alegre, RS, Brasil</div>
<div class="terminal-line">🎯 <span class="muted">Foco:</span> Desenvolvimento Web, UX/UI, Soluções Criativas</div>
            `
        },
        
        projects: {
            description: 'Ver projetos',
            execute: () => {
                setTimeout(() => {
                    window.location.href = 'projects.html';
                }, 1000);
                return `<div class="terminal-line">Abrindo página de projetos...</div>
<div class="terminal-line">Redirecionando em 1 segundo...</div>`;
            }
        },
        
        contact: {
            description: 'Informações de contato',
            execute: () => `
<div class="terminal-line">📧 <span class="muted">Email:</span> <a href="mailto:gabriellirech78@gmail.com" class="link">gabriellirech78@gmail.com</a></div>
<div class="terminal-line">💼 <span class="muted">LinkedIn:</span> <a href="https://www.linkedin.com/in/gabrielli-rech-721524278/" target="_blank" class="link">Gabrielli Rech</a></div>
<div class="terminal-line">🐙 <span class="muted">GitHub:</span> <a href="https://github.com/Gabrielli-Rech" target="_blank" class="link">Gabrielli-Rech</a></div>
<div class="terminal-line">📱 <span class="muted">WhatsApp:</span> <a href="https://wa.me/5551999999999" target="_blank" class="link">+55 51 99999-9999</a></div>
            `
        },
        
        skills: {
            description: 'Habilidades técnicas',
            execute: () => `
<div class="terminal-line"><span class="muted">🛠️  Stack Principal:</span></div>
<div class="terminal-line">  Front-end: HTML5, CSS3, JavaScript, React</div>
<div class="terminal-line">  Back-end: PHP, Java, Python, Node.js</div>
<div class="terminal-line">  Database: MySQL, PostgreSQL</div>
<div class="terminal-line">  Tools: Git, Docker, VS Code, Figma</div>
<div class="terminal-line"></div>
<div class="terminal-line"><span class="muted">🎯  Em Aprendizado:</span></div>
<div class="terminal-line">  • TypeScript</div>
<div class="terminal-line">  • React Native</div>
<div class="terminal-line">  • AWS</div>
<div class="terminal-line">  • DevOps</div>
            `
        },
        
        theme: {
            description: 'Alternar tema claro/escuro',
            execute: () => {
                const newTheme = document.body.classList.contains('light') ? 'dark' : 'light';
                setTheme(newTheme);
                return `<div class="terminal-line">Tema alterado para <span class="accent">${newTheme}</span></div>`;
            }
        },
        
        clear: {
            description: 'Limpar terminal',
            execute: () => {
                terminalBody.innerHTML = '';
                return '';
            }
        },
        
        ls: {
            description: 'Listar arquivos e diretórios',
            execute: (args) => {
                const dir = getCurrentDirectory();
                const items = Object.keys(dir.content).sort();
                
                if (items.length === 0) {
                    return '<div class="terminal-line muted">Diretório vazio</div>';
                }
                
                let output = '';
                items.forEach(item => {
                    const isDir = dir.content[item].type === 'directory';
                    const icon = isDir ? '📁' : '📄';
                    const color = isDir ? 'accent' : 'text';
                    output += `<div class="terminal-line">${icon} <span class="${color}">${item}</span></div>`;
                });
                
                return output;
            }
        },
        
        cat: {
            description: 'Mostrar conteúdo de arquivo',
            execute: (args) => {
                if (!args[0]) {
                    return '<div class="terminal-line error">Erro: Especifique um arquivo</div>';
                }
                
                const dir = getCurrentDirectory();
                const file = dir.content[args[0]];
                
                if (!file) {
                    return `<div class="terminal-line error">Erro: Arquivo '${args[0]}' não encontrado</div>`;
                }
                
                if (file.type !== 'file') {
                    return `<div class="terminal-line error">Erro: '${args[0]}' não é um arquivo</div>`;
                }
                
                return `<div class="terminal-line">${file.content.replace(/\n/g, '<br>')}</div>`;
            }
        },
        
        cd: {
            description: 'Navegar entre diretórios',
            execute: (args) => {
                const target = args[0];
                
                if (!target || target === '~') {
                    currentDirectory = ['home'];
                    return '<div class="terminal-line">Diretório alterado para ~</div>';
                }
                
                if (target === '..') {
                    if (currentDirectory.length > 1) {
                        currentDirectory.pop();
                    }
                    return `<div class="terminal-line">Diretório alterado para ${getCurrentPath()}</div>`;
                }
                
                const dir = getCurrentDirectory();
                const newDir = dir.content[target];
                
                if (!newDir || newDir.type !== 'directory') {
                    return `<div class="terminal-line error">Erro: Diretório '${target}' não encontrado</div>`;
                }
                
                currentDirectory.push(target);
                return `<div class="terminal-line">Diretório alterado para ${getCurrentPath()}</div>`;
            }
        },
        
        pwd: {
            description: 'Mostrar diretório atual',
            execute: () => {
                return `<div class="terminal-line">${getCurrentPath()}</div>`;
            }
        },
        
        date: {
            description: 'Mostrar data e hora',
            execute: () => {
                const now = new Date();
                const options = { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                };
                const dateStr = now.toLocaleDateString('pt-BR', options);
                return `<div class="terminal-line">📅 ${dateStr}</div>`;
            }
        },
        
        weather: {
            description: 'Previsão do tempo (Porto Alegre)',
            execute: async () => {
                appendTerminalLine('🌤️  Buscando dados meteorológicos...');
                
                try {
                    // Simulação de dados meteorológicos
                    await new Promise(resolve => setTimeout(resolve, 1000));
                    
                    const weatherData = {
                        temp: Math.floor(Math.random() * 15) + 15, // 15-30°C
                        condition: ['Ensolarado', 'Parcialmente nublado', 'Nublado', 'Chuvoso'][Math.floor(Math.random() * 4)],
                        humidity: Math.floor(Math.random() * 40) + 50, // 50-90%
                        wind: Math.floor(Math.random() * 20) + 5 // 5-25 km/h
                    };
                    
                    return `
<div class="terminal-line">🌍 <span class="accent">Porto Alegre, RS</span></div>
<div class="terminal-line">🌡️  Temperatura: ${weatherData.temp}°C</div>
<div class="terminal-line">☁️  Condição: ${weatherData.condition}</div>
<div class="terminal-line">💧 Umidade: ${weatherData.humidity}%</div>
<div class="terminal-line">💨 Vento: ${weatherData.wind} km/h</div>
                    `;
                } catch (error) {
                    return '<div class="terminal-line error">Erro ao buscar dados meteorológicos</div>';
                }
            }
        },
        
        quote: {
            description: 'Citação inspiradora',
            execute: () => {
                const quotes = [
                    "“O único modo de fazer um excelente trabalho é amar o que você faz.” - Steve Jobs",
                    "“Não espere. O tempo nunca será o certo.” - Napoleon Hill",
                    "“O sucesso é a soma de pequenos esforços repetidos dia após dia.” - Robert Collier",
                    "“O código é como o humor. Quando você tem que explicar, é ruim.” - Cory House",
                    "“Primeiro, resolva o problema. Então, escreva o código.” - John Johnson",
                    "“Medir o progresso da programação por linhas de código é como medir o progresso da construção de aeronaves por peso.” - Bill Gates",
                    "“Programadores de verdade não comentam seu código. Era difícil de escrever, deve ser difícil de entender.” - Anônimo",
                    "“Dê-me seis horas para cortar uma árvore e passarei as primeiras quatro afiando o machado.” - Abraham Lincoln"
                ];
                
                const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
                return `<div class="terminal-line">💡 ${randomQuote}</div>`;
            }
        },
        
        matrix: {
            description: 'Efeito Matrix',
            execute: () => {
                startMatrixEffect();
                return '<div class="terminal-line">🟢 Iniciando efeito Matrix... (Digite qualquer tecla para parar)</div>';
            }
        },
        
        game: {
            description: 'Jogo de adivinhação',
            execute: () => {
                const secretNumber = Math.floor(Math.random() * 100) + 1;
                let attempts = 0;
                
                appendTerminalLine('🎮 <span class="accent">Jogo de Adivinhação</span>');
                appendTerminalLine('Estou pensando em um número entre 1 e 100. Tente adivinhar!');
                
                const gameInput = (input) => {
                    attempts++;
                    const guess = parseInt(input);
                    
                    if (isNaN(guess)) {
                        appendTerminalLine('❌ Por favor, digite um número válido.');
                        return false;
                    }
                    
                    if (guess === secretNumber) {
                        appendTerminalLine(`🎉 <span class="accent">Parabéns!</span> Você acertou em ${attempts} tentativas!`);
                        return true;
                    } else if (guess < secretNumber) {
                        appendTerminalLine('📈 Muito baixo! Tente um número maior.');
                        return false;
                    } else {
                        appendTerminalLine('📉 Muito alto! Tente um número menor.');
                        return false;
                    }
                };
                
                startGameMode(gameInput);
                return '';
            }
        },
        
        calc: {
            description: 'Calculadora simples',
            execute: (args) => {
                if (!args[0]) {
                    return `
<div class="terminal-line">🧮 <span class="accent">Calculadora</span></div>
<div class="terminal-line">Uso: calc [expressão]</div>
<div class="terminal-line">Exemplo: calc 2 + 2</div>
<div class="terminal-line">Operadores: +, -, *, /, %</div>
                    `;
                }
                
                try {
                    const expression = args.join(' ');
                    // Substituir operadores para eval seguro
                    const safeExpression = expression
                        .replace(/[^0-9+\-*/().%]/g, '')
                        .replace(/(\d+)%/g, '($1/100)');
                    
                    const result = eval(safeExpression);
                    return `<div class="terminal-line">${expression} = <span class="accent">${result}</span></div>`;
                } catch (error) {
                    return '<div class="terminal-line error">Erro: Expressão inválida</div>';
                }
            }
        },
        
        banner: {
            description: 'Mostrar banner ASCII',
            execute: () => {
                const banner = `
<div class="terminal-line" style="color: var(--accent); font-family: monospace;">
╔═══════════════════════════════════════════════╗
║                                               ║
║   ██████╗  █████╗ ██████╗ ██████╗ ██╗███████╗║
║   ██╔══██╗██╔══██╗██╔══██╗██╔══██╗██║██╔════╝║
║   ██████╔╝███████║██████╔╝██████╔╝██║█████╗  ║
║   ██╔══██╗██╔══██║██╔══██╗██╔══██╗██║██╔══╝  ║
║   ██████╔╝██║  ██║██║  ██║██████╔╝██║███████╗║
║   ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ ╚═╝╚══════╝║
║                                               ║
║         Desenvolvedora de Software           ║
║                                               ║
╚═══════════════════════════════════════════════╝
</div>
                `;
                return banner;
            }
        },
        
        // Comando secreto
        sudo: {
            description: 'Comando secreto 😉',
            execute: () => {
                return `
<div class="terminal-line">🎮 <span class="accent">Comando Secreto Ativado!</span></div>
<div class="terminal-line">💫 Iniciando modo desenvolvedor...</div>
<div class="terminal-line">🚀 Recursos avançados habilitados!</div>
<div class="terminal-line">✨ Você descobriu um easter egg!</div>
<div class="terminal-line" style="color: var(--accent)">🌟 Obrigada por explorar meu portfolio!</div>
                `;
            }
        }
    };
    
    // Funções auxiliares
    function getCurrentDirectory() {
        let current = fileSystem;
        currentDirectory.forEach(dir => {
            current = current[dir].content;
        });
        return current;
    }
    
    function getCurrentPath() {
        return '~' + (currentDirectory.length > 1 ? '/' + currentDirectory.slice(1).join('/') : '');
    }
    
    function setTheme(theme) {
        const body = document.body;
        if (theme === 'light') {
            body.classList.add('light');
            $$('.theme-icon').forEach(icon => icon.textContent = '☀️');
        } else {
            body.classList.remove('light');
            $$('.theme-icon').forEach(icon => icon.textContent = '🌙');
        }
        localStorage.setItem('portfolio_theme_v2', theme);
    }
    
    // Modo jogo
    let gameMode = false;
    let gameCallback = null;
    
    function startGameMode(callback) {
        gameMode = true;
        gameCallback = callback;
        terminalInput.placeholder = "Digite seu palpite...";
        appendTerminalLine('<div class="terminal-line">🎮 <span class="muted">Modo jogo ativo. Digite "sair" para voltar.</span></div>');
    }
    
    function exitGameMode() {
        gameMode = false;
        gameCallback = null;
        terminalInput.placeholder = "$";
        appendTerminalLine('<div class="terminal-line">🎮 <span class="muted">Modo jogo encerrado.</span></div>');
    }
    
    // Efeito Matrix
    function startMatrixEffect() {
        const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789';
        let matrixInterval;
        
        function rain() {
            const line = document.createElement('div');
            line.className = 'terminal-line matrix-line';
            line.style.color = '#0f0';
            line.style.fontFamily = 'monospace';
            
            let content = '';
            for (let i = 0; i < 80; i++) {
                content += chars[Math.floor(Math.random() * chars.length)];
            }
            line.textContent = content;
            
            terminalBody.appendChild(line);
            terminalBody.scrollTop = terminalBody.scrollHeight;
            
            // Limitar número de linhas
            const lines = terminalBody.querySelectorAll('.matrix-line');
            if (lines.length > 20) {
                lines[0].remove();
            }
        }
        
        matrixInterval = setInterval(rain, 100);
        
        // Parar com qualquer tecla
        const stopMatrix = () => {
            clearInterval(matrixInterval);
            terminalInput.removeEventListener('input', stopMatrix);
            document.removeEventListener('keydown', stopMatrix);
            appendTerminalLine('<div class="terminal-line">🟡 Efeito Matrix interrompido.</div>');
        };
        
        terminalInput.addEventListener('input', stopMatrix);
        document.addEventListener('keydown', stopMatrix);
    }
    
    // Adicionar linha ao terminal
    function appendTerminalLine(content, isCommand = false) {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        
        if (isCommand) {
            const prompt = document.createElement('span');
            prompt.className = 'prompt';
            prompt.textContent = `gabrielli@portfolio:${getCurrentPath()} $ `;
            
            const command = document.createElement('span');
            command.className = 'command';
            command.textContent = content;
            
            line.appendChild(prompt);
            line.appendChild(command);
        } else {
            line.innerHTML = content;
        }
        
        terminalBody.appendChild(line);
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }
    
    // Processar comando
    function processCommand(input) {
        const trimmedInput = input.trim();
        if (!trimmedInput) return;
        
        // Adicionar ao histórico
        commandHistory.push(trimmedInput);
        historyIndex = commandHistory.length;
        
        if (gameMode) {
            if (trimmedInput.toLowerCase() === 'sair') {
                exitGameMode();
                return;
            }
            
            const gameResult = gameCallback(trimmedInput);
            if (gameResult) {
                exitGameMode();
            }
            return;
        }
        
        appendTerminalLine(trimmedInput, true);
        
        const args = trimmedInput.split(/\s+/);
        const commandName = args[0].toLowerCase();
        const commandArgs = args.slice(1);
        
        if (commands[commandName]) {
            const result = commands[commandName].execute(commandArgs);
            if (result) {
                appendTerminalLine(result);
            }
        } else {
            appendTerminalLine(`<div class="terminal-line error">Comando não encontrado: <span class="code">${commandName}</span>. Digite <span class="code">help</span> para ver comandos disponíveis.</div>`);
        }
    }
    
    // Navegação no histórico
    function navigateHistory(direction) {
        if (commandHistory.length === 0) return;
        
        if (direction === 'up') {
            if (historyIndex > 0) {
                historyIndex--;
            }
        } else {
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
            } else {
                historyIndex = commandHistory.length;
                terminalInput.value = currentInput;
                return;
            }
        }
        
        if (historyIndex < commandHistory.length) {
            terminalInput.value = commandHistory[historyIndex];
        }
    }
    
    // Auto-completar
    function autoComplete() {
        const input = terminalInput.value;
        const args = input.split(/\s+/);
        const currentArg = args[args.length - 1];
        
        if (args.length === 1) {
            // Auto-completar comandos
            const matches = Object.keys(commands).filter(cmd => 
                cmd.startsWith(currentArg.toLowerCase())
            );
            
            if (matches.length === 1) {
                terminalInput.value = matches[0] + ' ';
            } else if (matches.length > 1) {
                appendTerminalLine(`<div class="terminal-line muted">Comandos disponíveis: ${matches.join(', ')}</div>`);
            }
        } else {
            // Auto-completar arquivos/diretórios
            const dir = getCurrentDirectory();
            const items = Object.keys(dir.content);
            const matches = items.filter(item => 
                item.startsWith(currentArg)
            );
            
            if (matches.length === 1) {
                args[args.length - 1] = matches[0];
                terminalInput.value = args.join(' ') + (dir.content[matches[0]].type === 'directory' ? '/' : ' ');
            }
        }
    }
    
    // Event listeners
    openButtons.forEach(btn => {
        btn.addEventListener('click', openTerminal);
    });
    
    closeButton.addEventListener('click', closeTerminal);
    
    terminalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = terminalInput.value.trim();
        currentInput = '';
        
        if (input) {
            processCommand(input);
        }
        
        terminalInput.value = '';
    });
    
    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            navigateHistory('up');
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            navigateHistory('down');
        } else if (e.key === 'Tab') {
            e.preventDefault();
            autoComplete();
        } else {
            currentInput = terminalInput.value;
        }
    });
    
    // Fechar com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && terminalModal.classList.contains('open')) {
            if (gameMode) {
                exitGameMode();
            } else {
                closeTerminal();
            }
        }
    });
    
    // Fechar ao clicar fora
    terminalModal.addEventListener('click', (e) => {
        if (e.target === terminalModal) {
            closeTerminal();
        }
    });
    
    function openTerminal() {
        terminalModal.classList.add('open');
        terminalModal.setAttribute('aria-hidden', 'false');
        setTimeout(() => terminalInput.focus(), 100);
        
        // Mostrar banner inicial
        if (terminalBody.children.length <= 1) {
            appendTerminalLine(commands.banner.execute());
            appendTerminalLine('<div class="terminal-line">Bem-vinda(o) ao terminal! Digite <span class="code">help</span> para ver comandos disponíveis.</div>');
        }
    }
    
    function closeTerminal() {
        terminalModal.classList.remove('open');
        terminalModal.setAttribute('aria-hidden', 'true');
        terminalInput.value = '';
        gameMode = false;
        gameCallback = null;
    }
}

// Inicializar terminal quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', initEnhancedTerminal);