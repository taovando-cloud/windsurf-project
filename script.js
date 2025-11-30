Node,// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Variables globales
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    const seedContainer = document.querySelector('.seed-container');
    
    // Mostrar la sección de inicio al cargar la página
    showSection('inicio');
    
    // Navegación entre secciones
    function showSection(sectionId) {
        // Ocultar todas las secciones
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Mostrar la sección seleccionada
        const activeSection = document.getElementById(sectionId);
        if (activeSection) {
            activeSection.classList.add('active');
            // Desplazamiento suave al principio de la sección
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
        
        // Actualizar enlace activo en la navegación
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Manejar clic en los enlaces de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href').substring(1);
            showSection(sectionId);
        });
    });
    
    // Efecto de onda al hacer clic en botones
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Crear elemento de efecto de onda
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            // Posicionar el efecto
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            // Aplicar estilos al efecto
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            // Agregar el efecto al botón
            this.appendChild(ripple);
            
            // Eliminar el efecto después de la animación
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Navegar a la sección de fotosíntesis si es el botón de inicio
            if (this.classList.contains('cta-button')) {
                setTimeout(() => {
                    showSection('fotosintesis');
                }, 300);
            }
        });
    });
    
    // Interactividad de la semilla
    const seedButton = document.getElementById('seed-button');
    if (seedButton) {
        seedButton.addEventListener('click', function() {
            // Deshabilitar temporalmente el botón
            this.style.pointerEvents = 'none';
            
            // Agregar clase de animación
            this.classList.add('growing');
            
            // Cambiar el emoji para simular crecimiento
            const emojis = ['🌱', '🌿', '🌳'];
            let currentEmoji = 0;
            
            const growthInterval = setInterval(() => {
                currentEmoji++;
                if (currentEmoji < emojis.length) {
                    this.textContent = emojis[currentEmoji];
                    this.style.transform = `scale(${1 + (currentEmoji * 0.2)})`;
                } else {
                    clearInterval(growthInterval);
                    
                    // Volver al estado original después de un tiempo
                    setTimeout(() => {
                        this.textContent = '🌱';
                        this.style.transform = 'scale(1)';
                        this.classList.remove('growing');
                        this.style.pointerEvents = 'auto';
                    }, 1500);
                }
            }, 500);
        });
    }
    
    // Efecto de escritura para el título
    const title = document.querySelector('.header-content h1');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        let i = 0;
        const speed = 100; // Velocidad de la animación en milisegundos
        
        function typeWriter() {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, speed);
            }
        }
        
        // Iniciar animación después de 500ms
        setTimeout(typeWriter, 500);
    }
    
    // Efecto de aparición suave al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('growing');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar elementos con la clase 'observe-me'
    document.querySelectorAll('.content-container, .game-card, .interactive-seed').forEach(el => {
        observer.observe(el);
    });

    // Juego de memoria
    const memoryGrid = document.querySelector('.memory-grid');
    
    if (memoryGrid) {
        // Símbolos para las cartas (puedes cambiarlos por imágenes si lo prefieres)
        const symbols = ['🌱', '🌿', '🌻', '🌸', '🌺', '🌼', '🌹', '🌷'];
        const cards = [...symbols, ...symbols];
        let hasFlippedCard = false;
        let lockBoard = false;
        let firstCard, secondCard;
        let matchedPairs = 0;
        
        // Mezclar las cartas
        function shuffleCards() {
            for (let i = cards.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [cards[i], cards[j]] = [cards[j], cards[i]];
            }
        }
        
        // Crear las cartas en el tablero
        function createBoard() {
            memoryGrid.innerHTML = '';
            shuffleCards();
            
            cards.forEach((symbol, index) => {
                const card = document.createElement('div');
                card.classList.add('memory-card');
                card.setAttribute('data-symbol', symbol);
                card.setAttribute('data-index', index);
                
                const frontFace = document.createElement('div');
                frontFace.classList.add('front-face');
                frontFace.textContent = '❓';
                
                const backFace = document.createElement('div');
                backFace.classList.add('back-face');
                backFace.textContent = symbol;
                
                card.appendChild(frontFace);
                card.appendChild(backFace);
                card.addEventListener('click', flipCard);
                
                memoryGrid.appendChild(card);
            });
        }
        
        // Voltear una carta
        function flipCard() {
            if (lockBoard) return;
            if (this === firstCard) return;
            
            this.classList.add('flipped');
            
            if (!hasFlippedCard) {
                // Primera carta
                hasFlippedCard = true;
                firstCard = this;
                return;
            }
            
            // Segunda carta
            secondCard = this;
            checkForMatch();
        }
        
        // Comprobar si hay coincidencia
        function checkForMatch() {
            const isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;
            isMatch ? disableCards() : unflipCards();
        }
        
        // Deshabilitar cartas coincidentes
        function disableCards() {
            firstCard.removeEventListener('click', flipCard);
            secondCard.removeEventListener('click', flipCard);
            
            // Efecto de coincidencia
            firstCard.classList.add('matched');
            secondCard.classList.add('matched');
            
            matchedPairs++;
            
            // Verificar si se completó el juego
            if (matchedPairs === symbols.length) {
                setTimeout(() => {
                    alert('¡Felicidades! Has ganado el juego de memoria.');
                }, 500);
            }
            
            resetBoard();
        }
        
        // Volver a dar la vuelta a las cartas si no coinciden
        function unflipCards() {
            lockBoard = true;
            
            setTimeout(() => {
                firstCard.classList.remove('flipped');
                secondCard.classList.remove('flipped');
                
                resetBoard();
            }, 1000);
        }
        
        // Reiniciar el tablero
        function resetBoard() {
            [hasFlippedCard, lockBoard] = [false, false];
            [firstCard, secondCard] = [null, null];
        }
        
        // Inicializar el juego
        createBoard();
    }
});
