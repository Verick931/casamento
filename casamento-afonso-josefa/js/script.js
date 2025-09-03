// Data do casamento: 05 de Setembro de 2025
const weddingDate = new Date('2025-09-05T14:00:00').getTime();

// Elementos do contador
const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');

// Função para atualizar o contador regressivo
function updateCountdown() {
    const now = new Date().getTime();
    const timeLeft = weddingDate - now;

    if (timeLeft > 0) {
        // Calcular dias, horas, minutos e segundos
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        // Atualizar elementos na página
        daysElement.textContent = days.toString().padStart(2, '0');
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');

        // Adicionar animação quando os números mudam
        animateCounterChange(daysElement);
        animateCounterChange(hoursElement);
        animateCounterChange(minutesElement);
        animateCounterChange(secondsElement);
    } else {
        // Se a data já passou, mostrar mensagem especial
        daysElement.textContent = '00';
        hoursElement.textContent = '00';
        minutesElement.textContent = '00';
        secondsElement.textContent = '00';
        
        // Adicionar mensagem de celebração
        showCelebrationMessage();
    }
}

// Função para animar mudanças no contador
function animateCounterChange(element) {
    element.style.transform = 'scale(1.1)';
    element.style.transition = 'transform 0.2s ease';
    
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 200);
}

// Função para mostrar mensagem de celebração
function showCelebrationMessage() {
    const countdownSection = document.querySelector('.countdown-section');
    if (!document.querySelector('.celebration-message')) {
        const celebrationDiv = document.createElement('div');
        celebrationDiv.className = 'celebration-message';
        celebrationDiv.innerHTML = `
            <h2 style="color: #6a4c93; font-family: 'Dancing Script', cursive; font-size: 3rem; margin-top: 30px;">
                🎉 É hoje! Feliz Casamento! 🎉
            </h2>
        `;
        countdownSection.appendChild(celebrationDiv);
    }
}

// Reprodução automática da música após 6 segundos
function playWeddingMusic() {
    const audio = document.getElementById('wedding-music');
    
    // Tentar reproduzir a música
    if (audio) {
        audio.volume = 0.3; // Volume baixo para não incomodar
        audio.loop = true; // Repetir a música
        
        audio.play().catch(error => {
            console.log('Não foi possível reproduzir a música automaticamente:', error);
            // Criar botão para o utilizador ativar a música manualmente
            createMusicButton();
        });
    }
}

// Criar botão para ativar música manualmente (caso a reprodução automática falhe)
function createMusicButton() {
    if (!document.querySelector('.music-button')) {
        const musicButton = document.createElement('button');
        musicButton.className = 'music-button';
        musicButton.innerHTML = '🎵 Ativar Música';
        musicButton.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: linear-gradient(135deg, #ba55d3, #9370db);
            color: white;
            border: none;
            padding: 15px 25px;
            border-radius: 50px;
            font-size: 1rem;
            cursor: pointer;
            box-shadow: 0 5px 20px rgba(186, 85, 211, 0.3);
            transition: all 0.3s ease;
            z-index: 1000;
        `;
        
        musicButton.addEventListener('click', () => {
            const audio = document.getElementById('wedding-music');
            if (audio) {
                audio.volume = 0.3;
                audio.loop = true;
                audio.play();
                musicButton.style.display = 'none';
            }
        });
        
        musicButton.addEventListener('mouseenter', () => {
            musicButton.style.transform = 'translateY(-3px)';
            musicButton.style.boxShadow = '0 8px 25px rgba(186, 85, 211, 0.4)';
        });
        
        musicButton.addEventListener('mouseleave', () => {
            musicButton.style.transform = 'translateY(0)';
            musicButton.style.boxShadow = '0 5px 20px rgba(186, 85, 211, 0.3)';
        });
        
        document.body.appendChild(musicButton);
    }
}

// Animações de entrada quando a página carrega
function initializeAnimations() {
    // Animar elementos quando entram na viewport
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    const animatedElements = document.querySelectorAll('.message-card, .location-card, .countdown-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Efeito de partículas de corações flutuantes
function createFloatingHearts() {
    const heartsContainer = document.createElement('div');
    heartsContainer.className = 'floating-hearts';
    heartsContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    document.body.appendChild(heartsContainer);

    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '💕';
        heart.style.cssText = `
            position: absolute;
            font-size: ${Math.random() * 20 + 10}px;
            left: ${Math.random() * 100}%;
            top: 100%;
            opacity: 0.7;
            animation: floatUp ${Math.random() * 3 + 4}s linear forwards;
        `;
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 7000);
    }

    // Criar corações a cada 3 segundos
    setInterval(createHeart, 3000);
}

// CSS para animação dos corações flutuantes
function addFloatingHeartsCSS() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0.7;
            }
            50% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Função para scroll suave
function initializeSmoothScroll() {
    // Adicionar scroll suave para links internos (se houver)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Função para adicionar efeitos de hover nos cartões
function initializeCardEffects() {
    const cards = document.querySelectorAll('.message-card, .location-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Inicialização quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    // Iniciar contador regressivo
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Reproduzir música após 6 segundos
    setTimeout(playWeddingMusic, 6000);
    
    // Inicializar animações
    initializeAnimations();
    
    // Adicionar corações flutuantes
    addFloatingHeartsCSS();
    createFloatingHearts();
    
    // Inicializar scroll suave
    initializeSmoothScroll();
    
    // Inicializar efeitos dos cartões
    initializeCardEffects();
    
    // Adicionar classe para animação inicial
    document.body.classList.add('loaded');
});

// Adicionar CSS para animação inicial
const initialAnimationCSS = document.createElement('style');
initialAnimationCSS.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
    
    .music-button:hover {
        transform: translateY(-3px) !important;
    }
`;
document.head.appendChild(initialAnimationCSS);



// ===== INTEGRAÇÃO DOS MAPAS DO GOOGLE MAPS =====

// Coordenadas dos locais
const locations = {
    // Coordenadas extraídas do link do salão: https://maps.app.goo.gl/qgTxsu9RxNJ8W8n5A
    reception: {
        lat: -8.8137, // Coordenadas aproximadas para Angola (será ajustado conforme necessário)
        lng: 13.2894,
        name: 'Salão de Festas',
        address: 'Local da Recepção'
    },
    church: {
        lat: -8.8100, // Coordenadas próximas para a igreja
        lng: 13.2850,
        name: 'Igreja',
        address: 'Local da Cerimónia Religiosa'
    }
};

// Função para inicializar os mapas
function initializeMaps() {
    // Verificar se a API do Google Maps está carregada
    if (typeof google === 'undefined' || typeof google.maps === 'undefined') {
        console.log('API do Google Maps não está disponível');
        showMapAlternative();
        return;
    }

    // Inicializar mapa da igreja
    initializeChurchMap();
    
    // Inicializar mapa do salão
    initializeReceptionMap();
}

// Inicializar mapa da igreja
function initializeChurchMap() {
    const churchMapElement = document.getElementById('church-map');
    if (!churchMapElement) return;

    const churchMap = new google.maps.Map(churchMapElement, {
        zoom: 15,
        center: locations.church,
        styles: getMapStyles(),
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        streetViewControl: true,
        fullscreenControl: true
    });

    // Adicionar marcador personalizado para a igreja
    const churchMarker = new google.maps.Marker({
        position: locations.church,
        map: churchMap,
        title: locations.church.name,
        icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="20" r="18" fill="#6a4c93" stroke="#fff" stroke-width="2"/>
                    <text x="20" y="26" text-anchor="middle" fill="white" font-size="16">⛪</text>
                </svg>
            `),
            scaledSize: new google.maps.Size(40, 40)
        }
    });

    // Adicionar janela de informação
    const churchInfoWindow = new google.maps.InfoWindow({
        content: `
            <div style="padding: 10px; font-family: 'Lato', sans-serif;">
                <h3 style="color: #6a4c93; margin: 0 0 10px 0;">${locations.church.name}</h3>
                <p style="margin: 0; color: #666;">Cerimónia Religiosa</p>
                <p style="margin: 5px 0 0 0; color: #666;"><strong>Horário:</strong> 14:00</p>
            </div>
        `
    });

    churchMarker.addListener('click', () => {
        churchInfoWindow.open(churchMap, churchMarker);
    });
}

// Inicializar mapa do salão
function initializeReceptionMap() {
    const receptionMapElement = document.getElementById('reception-map');
    if (!receptionMapElement) return;

    const receptionMap = new google.maps.Map(receptionMapElement, {
        zoom: 15,
        center: locations.reception,
        styles: getMapStyles(),
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        streetViewControl: true,
        fullscreenControl: true
    });

    // Adicionar marcador personalizado para o salão
    const receptionMarker = new google.maps.Marker({
        position: locations.reception,
        map: receptionMap,
        title: locations.reception.name,
        icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="20" r="18" fill="#ba55d3" stroke="#fff" stroke-width="2"/>
                    <text x="20" y="26" text-anchor="middle" fill="white" font-size="16">🎉</text>
                </svg>
            `),
            scaledSize: new google.maps.Size(40, 40)
        }
    });

    // Adicionar janela de informação
    const receptionInfoWindow = new google.maps.InfoWindow({
        content: `
            <div style="padding: 10px; font-family: 'Lato', sans-serif;">
                <h3 style="color: #ba55d3; margin: 0 0 10px 0;">${locations.reception.name}</h3>
                <p style="margin: 0; color: #666;">Recepção e Festa</p>
                <p style="margin: 5px 0 0 0; color: #666;"><strong>Horário:</strong> 16:00</p>
                <a href="https://maps.app.goo.gl/qgTxsu9RxNJ8W8n5A" target="_blank" 
                   style="color: #ba55d3; text-decoration: none; font-weight: bold;">
                   📍 Ver no Google Maps
                </a>
            </div>
        `
    });

    receptionMarker.addListener('click', () => {
        receptionInfoWindow.open(receptionMap, receptionMarker);
    });
}

// Estilos personalizados para os mapas
function getMapStyles() {
    return [
        {
            "featureType": "all",
            "elementType": "geometry.fill",
            "stylers": [{"weight": "2.00"}]
        },
        {
            "featureType": "all",
            "elementType": "geometry.stroke",
            "stylers": [{"color": "#9c9c9c"}]
        },
        {
            "featureType": "all",
            "elementType": "labels.text",
            "stylers": [{"visibility": "on"}]
        },
        {
            "featureType": "landscape",
            "elementType": "all",
            "stylers": [{"color": "#f2f2f2"}]
        },
        {
            "featureType": "landscape",
            "elementType": "geometry.fill",
            "stylers": [{"color": "#ffffff"}]
        },
        {
            "featureType": "landscape.man_made",
            "elementType": "geometry.fill",
            "stylers": [{"color": "#ffffff"}]
        },
        {
            "featureType": "poi",
            "elementType": "all",
            "stylers": [{"visibility": "off"}]
        },
        {
            "featureType": "road",
            "elementType": "all",
            "stylers": [{"saturation": -100}, {"lightness": 45}]
        },
        {
            "featureType": "road",
            "elementType": "geometry.fill",
            "stylers": [{"color": "#eeeeee"}]
        },
        {
            "featureType": "road",
            "elementType": "labels.text.fill",
            "stylers": [{"color": "#7b7b7b"}]
        },
        {
            "featureType": "road",
            "elementType": "labels.text.stroke",
            "stylers": [{"color": "#ffffff"}]
        },
        {
            "featureType": "road.highway",
            "elementType": "all",
            "stylers": [{"visibility": "simplified"}]
        },
        {
            "featureType": "road.arterial",
            "elementType": "labels.icon",
            "stylers": [{"visibility": "off"}]
        },
        {
            "featureType": "transit",
            "elementType": "all",
            "stylers": [{"visibility": "off"}]
        },
        {
            "featureType": "water",
            "elementType": "all",
            "stylers": [{"color": "#ba55d3"}, {"visibility": "on"}]
        },
        {
            "featureType": "water",
            "elementType": "geometry.fill",
            "stylers": [{"color": "#ba55d3"}]
        },
        {
            "featureType": "water",
            "elementType": "labels.text.fill",
            "stylers": [{"color": "#070707"}]
        },
        {
            "featureType": "water",
            "elementType": "labels.text.stroke",
            "stylers": [{"color": "#ffffff"}]
        }
    ];
}

// Função alternativa caso os mapas não carreguem
function showMapAlternative() {
    const mapContainers = document.querySelectorAll('.map-container');
    
    mapContainers.forEach((container, index) => {
        const isReception = container.id === 'reception-map';
        const locationName = isReception ? 'Salão de Festas' : 'Igreja';
        const locationTime = isReception ? '21:00' : '16:00';
        const mapLink = isReception ? 'https://maps.app.goo.gl/qgTxsu9RxNJ8W8n5A' : '#';
        
        container.innerHTML = `
            <div style="
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                height: 100%;
                background: linear-gradient(135deg, #f8f4ff 0%, #e8d5ff 100%);
                border-radius: 15px;
                padding: 20px;
                text-align: center;
            ">
                <div style="font-size: 3rem; margin-bottom: 15px;">
                    ${isReception ? '🎉' : '⛪'}
                </div>
                <h4 style="color: #6a4c93; margin-bottom: 10px; font-family: 'Playfair Display', serif;">
                    ${locationName}
                </h4>
                <p style="color: #8b5a96; margin-bottom: 15px;">
                    Horário: ${locationTime}
                </p>
                ${isReception ? `
                    <a href="${mapLink}" target="_blank" style="
                        background: linear-gradient(135deg, #ba55d3, #9370db);
                        color: white;
                        padding: 10px 20px;
                        border-radius: 25px;
                        text-decoration: none;
                        font-weight: bold;
                        transition: all 0.3s ease;
                    " onmouseover="this.style.transform='translateY(-2px)'" 
                       onmouseout="this.style.transform='translateY(0)'">
                        📍 Ver Localização
                    </a>
                ` : `
                    <p style="color: #9370db; font-style: italic;">
                        Localização será confirmada
                    </p>
                `}
            </div>
        `;
    });
}

// Função para carregar os mapas quando a API estiver pronta
function loadMapsWhenReady() {
    if (typeof google !== 'undefined' && typeof google.maps !== 'undefined') {
        initializeMaps();
    } else {
        // Tentar novamente após 1 segundo
        setTimeout(loadMapsWhenReady, 1000);
    }
}

// Adicionar inicialização dos mapas ao carregamento da página
document.addEventListener('DOMContentLoaded', function() {
    // Aguardar um pouco para garantir que a API do Google Maps carregue
    setTimeout(loadMapsWhenReady, 2000);
});

// Callback global para a API do Google Maps (caso seja necessário)
window.initMap = function() {
    initializeMaps();
};

