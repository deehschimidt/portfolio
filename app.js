// JavaScript para o Portfólio de Andre Schimidt
// Arquivo de controle da navegação e interações do site

document.addEventListener('DOMContentLoaded', function() {
    console.log('Iniciando aplicação do portfólio...');
    
    // Elementos do DOM
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.querySelector('.nav');
    const contactForm = document.getElementById('contactForm');
    const heroActionBtns = document.querySelectorAll('.hero-actions .btn');

    // Estado do menu mobile
    let mobileMenuOpen = false;

    // Função principal para mostrar seção específica
    function showSection(targetSectionId) {
        console.log('Navegando para seção:', targetSectionId);
        
        // Remove classe ativa de todas as seções
        sections.forEach(section => {
            section.classList.remove('section-active');
            section.style.display = 'none';
        });

        // Remove classe ativa de todos os links de navegação
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Adiciona classe ativa à seção alvo
        const targetSection = document.getElementById(targetSectionId);
        if (targetSection) {
            targetSection.classList.add('section-active');
            targetSection.style.display = 'block';
            console.log('Seção ativada:', targetSectionId);
        } else {
            console.error('Seção não encontrada:', targetSectionId);
        }

        // Adiciona classe ativa ao link correspondente
        const activeLink = document.querySelector(`[data-section="${targetSectionId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Scroll suave para o topo da página
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Fecha o menu mobile se estiver aberto
        if (mobileMenuOpen) {
            closeMobileMenu();
        }

        // Atualiza URL
        history.pushState(null, null, `#${targetSectionId}`);
    }

    // Função para abrir menu mobile
    function openMobileMenu() {
        const navList = nav.querySelector('.nav-list');
        
        nav.style.display = 'block';
        nav.style.position = 'absolute';
        nav.style.top = '100%';
        nav.style.left = '0';
        nav.style.right = '0';
        nav.style.backgroundColor = 'var(--color-surface)';
        nav.style.borderTop = '1px solid var(--color-border)';
        nav.style.boxShadow = 'var(--shadow-md)';
        nav.style.zIndex = '999';
        
        navList.style.flexDirection = 'column';
        navList.style.padding = 'var(--space-16)';
        navList.style.gap = '0';
        
        const navItems = navList.querySelectorAll('li');
        navItems.forEach(item => {
            item.style.width = '100%';
            const link = item.querySelector('.nav-link');
            if (link) {
                link.style.display = 'block';
                link.style.width = '100%';
                link.style.padding = 'var(--space-12) var(--space-16)';
                link.style.borderRadius = 'var(--radius-base)';
                link.style.marginBottom = 'var(--space-4)';
            }
        });

        document.body.classList.add('mobile-menu-active');
        mobileMenuOpen = true;
    }

    // Função para fechar menu mobile
    function closeMobileMenu() {
        const navList = nav.querySelector('.nav-list');
        
        nav.style.display = '';
        nav.style.position = '';
        nav.style.top = '';
        nav.style.left = '';
        nav.style.right = '';
        nav.style.backgroundColor = '';
        nav.style.borderTop = '';
        nav.style.boxShadow = '';
        nav.style.zIndex = '';
        
        navList.style.flexDirection = '';
        navList.style.padding = '';
        navList.style.gap = '';
        
        const navItems = navList.querySelectorAll('li');
        navItems.forEach(item => {
            item.style.width = '';
            const link = item.querySelector('.nav-link');
            if (link) {
                link.style.display = '';
                link.style.width = '';
                link.style.padding = '';
                link.style.borderRadius = '';
                link.style.marginBottom = '';
            }
        });

        document.body.classList.remove('mobile-menu-active');
        mobileMenuOpen = false;
    }

    // Inicialização da navegação
    function initializeNavigation() {
        console.log('Inicializando navegação...');
        
        // Event listeners para links de navegação
        navLinks.forEach((link, index) => {
            console.log(`Configurando link ${index}:`, link.getAttribute('data-section'));
            
            link.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const targetSection = this.getAttribute('data-section');
                console.log('Link clicado, navegando para:', targetSection);
                
                if (targetSection) {
                    showSection(targetSection);
                }
            });
        });

        // Event listeners para botões de ação do hero
        heroActionBtns.forEach((btn, index) => {
            console.log(`Configurando botão hero ${index}:`, btn.getAttribute('data-section'));
            
            btn.addEventListener('click', function(e) {
                const targetSection = this.getAttribute('data-section');
                if (targetSection) {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('Botão hero clicado, navegando para:', targetSection);
                    showSection(targetSection);
                }
            });
        });

        // Event listener para menu mobile
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                if (mobileMenuOpen) {
                    closeMobileMenu();
                } else {
                    openMobileMenu();
                }
            });
        }

        // Fecha menu mobile quando clica fora dele
        document.addEventListener('click', function(e) {
            if (mobileMenuOpen && 
                !nav.contains(e.target) && 
                !mobileMenuBtn.contains(e.target)) {
                closeMobileMenu();
            }
        });

        console.log('Navegação inicializada com sucesso');
    }

    // Função para tornar informações de contato clicáveis
    function makeContactInfoClickable() {
        // Encontra todos os elementos com informações de contato
        const infoItems = document.querySelectorAll('.info-item, .contact-item');
        
        infoItems.forEach(item => {
            const text = item.textContent || item.innerText;
            
            // Verifica se contém email
            if (text.includes('andreschimidt95@gmail.com')) {
                const emailSpan = item.querySelector('span:not(.info-icon):not(.contact-icon)');
                if (emailSpan) {
                    emailSpan.innerHTML = '<a href="mailto:andreschimidt95@gmail.com" style="color: var(--color-primary); text-decoration: none;">andreschimidt95@gmail.com</a>';
                }
            }
            
            // Verifica se contém telefone
            if (text.includes('(41) 99903-2221')) {
                const phoneSpan = item.querySelector('span:not(.info-icon):not(.contact-icon)');
                if (phoneSpan) {
                    phoneSpan.innerHTML = '<a href="tel:+5541999032221" style="color: var(--color-primary); text-decoration: none;">(41) 99903-2221</a>';
                }
            }
        });

        // Também torna clicáveis os elementos na seção de contato
        const contactItems = document.querySelectorAll('.contact-item p');
        contactItems.forEach(p => {
            if (p.textContent.includes('andreschimidt95@gmail.com')) {
                p.innerHTML = '<a href="mailto:andreschimidt95@gmail.com" style="color: var(--color-primary); text-decoration: none;">andreschimidt95@gmail.com</a>';
            }
            if (p.textContent.includes('(41) 99903-2221')) {
                p.innerHTML = '<a href="tel:+5541999032221" style="color: var(--color-primary); text-decoration: none;">(41) 99903-2221</a>';
            }
        });
    }

    // Controle do formulário de contato
    function initializeContactForm() {
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Validação básica dos campos obrigatórios
                const name = document.getElementById('name').value.trim();
                const email = document.getElementById('email').value.trim();
                const message = document.getElementById('message').value.trim();
                
                // Verifica se os campos obrigatórios estão preenchidos
                if (!name || !email || !message) {
                    showFormMessage('Por favor, preencha todos os campos obrigatórios.', 'error');
                    return;
                }

                // Validação básica de email
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    showFormMessage('Por favor, insira um email válido.', 'error');
                    return;
                }

                // Simula envio bem-sucedido (apenas visual)
                showFormMessage('Mensagem enviada com sucesso! Entrarei em contato em breve.', 'success');
                
                // Limpa o formulário após 3 segundos
                setTimeout(() => {
                    contactForm.reset();
                    removeFormMessage();
                }, 3000);
            });
        }
    }

    // Função para mostrar mensagem do formulário
    function showFormMessage(message, type) {
        removeFormMessage();
        
        const messageDiv = document.createElement('div');
        messageDiv.id = 'form-message';
        messageDiv.className = `status status--${type}`;
        messageDiv.textContent = message;
        messageDiv.style.marginTop = 'var(--space-16)';
        messageDiv.style.textAlign = 'center';
        
        contactForm.parentNode.insertBefore(messageDiv, contactForm.nextSibling);
    }

    // Função para remover mensagem do formulário
    function removeFormMessage() {
        const existingMessage = document.getElementById('form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
    }

    // Event listener para redimensionamento da tela
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && mobileMenuOpen) {
            closeMobileMenu();
        }
    });

    // Gerencia navegação pelo histórico do browser
    window.addEventListener('popstate', function() {
        const hash = window.location.hash.substring(1);
        if (hash && document.getElementById(hash)) {
            showSection(hash);
        } else {
            showSection('sobre');
        }
    });

    // Função para adicionar efeitos visuais aos cards
    function addCardEffects() {
        const cards = document.querySelectorAll('.project-card, .cert-card, .skills-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-4px)';
                this.style.boxShadow = 'var(--shadow-lg)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'var(--shadow-sm)';
            });
        });
    }

    // Função principal de inicialização
    function initializeApp() {
        console.log('Inicializando aplicação completa...');
        
        // Primeiro, esconde todas as seções
        sections.forEach(section => {
            section.style.display = 'none';
            section.classList.remove('section-active');
        });
        
        // Inicializa componentes
        initializeNavigation();
        initializeContactForm();
        makeContactInfoClickable();
        addCardEffects();
        
        // Determina seção inicial
        const hash = window.location.hash.substring(1);
        const initialSection = (hash && document.getElementById(hash)) ? hash : 'sobre';
        
        console.log('Mostrando seção inicial:', initialSection);
        showSection(initialSection);
        
        // Torna o body visível
        document.body.style.opacity = '1';
        
        console.log('Aplicação inicializada com sucesso!');
    }

    // Inicializa tudo após um pequeno delay para garantir que o DOM esteja pronto
    setTimeout(initializeApp, 100);
});

// API global para controle externo
window.portfolioApp = {
    navigateTo: function(sectionId) {
        const link = document.querySelector(`[data-section="${sectionId}"]`);
        if (link) {
            link.click();
        }
    },
    
    getCurrentSection: function() {
        const activeSection = document.querySelector('.section-active');
        return activeSection ? activeSection.id : null;
    },
    
    validateContactForm: function() {
        const name = document.getElementById('name')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const message = document.getElementById('message')?.value.trim() || '';
        
        return {
            isValid: name && email && message && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
            errors: {
                name: !name ? 'Nome é obrigatório' : null,
                email: !email ? 'Email é obrigatório' : (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ? 'Email inválido' : null),
                message: !message ? 'Mensagem é obrigatória' : null
            }
        };
    }
};