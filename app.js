// ==========================================
// DATOS DE LA APLICACIÓN
// ==========================================

const transportData = {
    neighborhoods: [
        "Zona Colonial", "Gazcue", "Naco", "Piantini", "Bella Vista",
        "Los Mina", "Villa Mella", "Herrera", "San Carlos", "Cristo Rey",
        "Los Alcarrizos", "Santo Domingo Oeste", "Boca Chica", "Villa Duarte"
    ],
    routes: [
        {
            id: 1,
            from: "Zona Colonial",
            to: "Naco",
            segments: [
                { type: "concho", time: 15, cost: 25, conditions: [] },
                { type: "guagua", time: 10, cost: 15, conditions: [{name: "lluvia", pct: 30}] }
            ]
        },
        {
            id: 2,
            from: "Zona Colonial",
            to: "Naco",
            segments: [
                { type: "motoconcho", time: 12, cost: 50, conditions: [{name: "lluvia", pct: 50}] }
            ]
        },
        {
            id: 3,
            from: "Gazcue",
            to: "Piantini",
            segments: [
                { type: "concho", time: 8, cost: 25, conditions: [{name: "hora_pico", pct: 40}] }
            ]
        },
        {
            id: 4,
            from: "Los Mina",
            to: "Zona Colonial",
            segments: [
                { type: "guagua", time: 25, cost: 30, conditions: [{name: "hora_pico", pct: 35}] },
                { type: "concho", time: 10, cost: 25, conditions: [] }
            ]
        },
        {
            id: 5,
            from: "Villa Mella",
            to: "Gazcue",
            segments: [
                { type: "guagua", time: 30, cost: 35, conditions: [{name: "hora_pico", pct: 45}] }
            ]
        },
        {
            id: 6,
            from: "Naco",
            to: "Bella Vista",
            segments: [
                { type: "concho", time: 5, cost: 25, conditions: [] }
            ]
        },
        {
            id: 7,
            from: "Piantini",
            to: "Cristo Rey",
            segments: [
                { type: "guagua", time: 15, cost: 25, conditions: [{name: "hora_pico", pct: 30}] },
                { type: "motoconcho", time: 8, cost: 40, conditions: [] }
            ]
        },
        {
            id: 8,
            from: "Los Alcarrizos",
            to: "Gazcue",
            segments: [
                { type: "carro_publico", time: 20, cost: 50, conditions: [{name: "hora_pico", pct: 25}] }
            ]
        },
        {
            id: 9,
            from: "Zona Colonial",
            to: "Bella Vista",
            segments: [
                { type: "concho", time: 18, cost: 30, conditions: [{name: "hora_pico", pct: 35}] }
            ]
        },
        {
            id: 10,
            from: "Gazcue",
            to: "Los Mina",
            segments: [
                { type: "guagua", time: 28, cost: 35, conditions: [{name: "lluvia", pct: 40}] }
            ]
        }
    ]
};

// Traducciones
const translations = {
    es: {
        planRoute: "Planifica tu ruta",
        origin: "Origen",
        destination: "Destino",
        calculate: "Calcular rutas",
        favorites: "⭐ Mis Favoritas",
        sortTime: "Por tiempo",
        sortCost: "Por costo",
        sortTransfers: "Por transbordos",
        footer: "Simulador de transporte público dominicano",
        time: "Tiempo",
        cost: "Costo",
        transfers: "Transbordos",
        addFavorite: "Agregar a favoritas",
        removeFavorite: "Quitar de favoritas",
        noRoutes: "No hay rutas disponibles",
        selectRoute: "Selecciona origen y destino para ver rutas",
        remove: "Eliminar",
        minutes: "min"
    },
    en: {
        planRoute: "Plan your route",
        origin: "Origin",
        destination: "Destination",
        calculate: "Calculate routes",
        favorites: "⭐ My Favorites",
        sortTime: "By time",
        sortCost: "By cost",
        sortTransfers: "By transfers",
        footer: "Dominican public transport simulator",
        time: "Time",
        cost: "Cost",
        transfers: "Transfers",
        addFavorite: "Add to favorites",
        removeFavorite: "Remove from favorites",
        noRoutes: "No routes available",
        selectRoute: "Select origin and destination to see routes",
        remove: "Remove",
        minutes: "min"
    }
};

// ==========================================
// ESTADO DE LA APLICACIÓN
// ==========================================

let currentLang = 'es';
let currentTheme = 'light';
let favorites = [];
let currentSort = 'time';
let activeConditions = {
    lluvia: false,
    hora_pico: false,
    paro: false
};

// ==========================================
// INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Iniciando GuaguaTime RD...');
    
    try {
        loadFavorites();
        populateSelects();
        setupEventListeners();
        checkConditions();
        applyTranslations();
        showEmptyState();
        
        console.log('✅ Aplicación lista');
    } catch (error) {
        console.error('❌ Error al inicializar:', error);
    }
});

// ==========================================
// FUNCIONES DE INICIALIZACIÓN
// ==========================================

function populateSelects() {
    const originSelect = document.getElementById('origin');
    const destSelect = document.getElementById('destination');
    
    if (!originSelect || !destSelect) {
        console.error('❌ No se encontraron los elementos select');
        return;
    }
    
    console.log('📍 Poblando selectores con', transportData.neighborhoods.length, 'barrios');
    
    transportData.neighborhoods.forEach(function(neighborhood) {
        const option1 = document.createElement('option');
        option1.value = neighborhood;
        option1.textContent = neighborhood;
        originSelect.appendChild(option1);

        const option2 = document.createElement('option');
        option2.value = neighborhood;
        option2.textContent = neighborhood;
        destSelect.appendChild(option2);
    });
    
    console.log('✅ Selectores poblados correctamente');
}

function setupEventListeners() {
    const form = document.getElementById('routeForm');
    const themeBtn = document.getElementById('themeToggle');
    const langBtn = document.getElementById('langToggle');
    
    console.log('🔧 Configurando event listeners...');
    console.log('Form encontrado:', form);
    
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
        console.log('✅ Event listener de form agregado');
    } else {
        console.error('❌ No se encontró el formulario');
    }
    
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }
    
    if (langBtn) {
        langBtn.addEventListener('click', toggleLanguage);
    }
    
    document.querySelectorAll('.sort-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.sort-btn').forEach(function(b) {
                b.classList.remove('active');
            });
            btn.classList.add('active');
            currentSort = btn.dataset.sort;
            
            const origin = document.getElementById('origin').value;
            const dest = document.getElementById('destination').value;
            
            if (origin && dest) {
                calculateRoutes(origin, dest);
            }
        });
    });
    
    console.log('✅ Event listeners configurados');
}

// ==========================================
// FUNCIONES PRINCIPALES
// ==========================================

function handleFormSubmit(e) {
    e.preventDefault();
    
    const originSelect = document.getElementById('origin');
    const destSelect = document.getElementById('destination');
    
    console.log('📝 Form submitted');
    console.log('Origin element:', originSelect);
    console.log('Dest element:', destSelect);
    
    const origin = originSelect ? originSelect.value : '';
    const destination = destSelect ? destSelect.value : '';
    
    console.log('🔍 Buscando rutas de', origin, 'a', destination);
    
    if (!origin || !destination) {
        showAlert('Por favor selecciona origen y destino', 'warning');
        return;
    }
    
    if (origin === destination) {
        showAlert('Origen y destino deben ser diferentes', 'warning');
        return;
    }
    
    calculateRoutes(origin, destination);
}

function calculateRoutes(origin, destination) {
    const routes = transportData.routes.filter(function(r) {
        return r.from === origin && r.to === destination;
    });

    console.log('📊 Rutas encontradas:', routes.length);

    if (routes.length === 0) {
        showEmptyState();
        return;
    }

    const calculatedRoutes = routes.map(function(route) {
        let totalTime = 0;
        let totalCost = 0;
        
        route.segments.forEach(function(segment) {
            let time = segment.time;
            let cost = segment.cost;
            
            segment.conditions.forEach(function(condition) {
                if (activeConditions[condition.name]) {
                    time *= (1 + condition.pct / 100);
                    cost *= (1 + condition.pct / 100);
                }
            });
            
            totalTime += time;
            totalCost += cost;
        });

        return {
            id: route.id,
            from: route.from,
            to: route.to,
            segments: route.segments,
            totalTime: Math.round(totalTime),
            totalCost: Math.round(totalCost),
            transfers: route.segments.length - 1
        };
    });

    sortAndDisplayRoutes(calculatedRoutes);
}

function sortAndDisplayRoutes(routes) {
    const sorted = routes.slice().sort(function(a, b) {
        if (currentSort === 'time') return a.totalTime - b.totalTime;
        if (currentSort === 'cost') return a.totalCost - b.totalCost;
        if (currentSort === 'transfers') return a.transfers - b.transfers;
        return 0;
    });

    displayRoutes(sorted);
}

function displayRoutes(routes) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '';

    console.log('🎨 Mostrando', routes.length, 'rutas');

    routes.forEach(function(route) {
        const isFavorite = favorites.some(function(f) {
            return f.id === route.id;
        });
        const card = createRouteCard(route, isFavorite);
        resultsDiv.appendChild(card);
    });
}

function createRouteCard(route, isFavorite) {
    const card = document.createElement('div');
    card.className = 'route-card' + (isFavorite ? ' favorite' : '');
    
    const mainType = route.segments[0].type;
    const typeMap = {
        'concho': 'Concho',
        'guagua': 'Guagua',
        'carro_publico': 'Carro Público',
        'motoconcho': 'Motoconcho'
    };

    card.innerHTML = `
        <div class="route-header">
            <span class="route-type type-${mainType.replace('_', '-')}">${typeMap[mainType]}</span>
            <span class="star" data-route-id="${route.id}">${isFavorite ? '⭐' : '☆'}</span>
        </div>
        <p><strong>${route.from}</strong> → <strong>${route.to}</strong></p>
        <div class="route-stats">
            <div class="stat">
                <div class="stat-value">${route.totalTime}</div>
                <div class="stat-label" data-i18n="minutes">min</div>
            </div>
            <div class="stat">
                <div class="stat-value">$${route.totalCost}</div>
                <div class="stat-label" data-i18n="cost">Costo</div>
            </div>
            <div class="stat">
                <div class="stat-value">${route.transfers}</div>
                <div class="stat-label" data-i18n="transfers">Transbordos</div>
            </div>
            <div class="stat">
                <div class="stat-value">${route.segments.length}</div>
                <div class="stat-label">Tramos</div>
            </div>
        </div>
        <div class="mini-map">
            ${createMiniMap(route)}
        </div>
    `;

    const star = card.querySelector('.star');
    star.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleFavorite(route);
    });

    applyTranslations();
    return card;
}

function createMiniMap(route) {
    const segments = route.segments.length;
    const width = 300;
    const height = 80;
    const segmentWidth = width / (segments + 1);

    let svg = '<svg viewBox="0 0 ' + width + ' ' + height + '" xmlns="http://www.w3.org/2000/svg">';
    
    svg += '<line x1="20" y1="40" x2="' + (width - 20) + '" y2="40" stroke="#cbd5e1" stroke-width="2"/>';
    
    for (let i = 0; i <= segments; i++) {
        const x = 20 + (i * segmentWidth);
        const color = i === 0 ? '#10b981' : i === segments ? '#ef4444' : '#3b82f6';
        svg += '<circle cx="' + x + '" cy="40" r="6" fill="' + color + '"/>';
    }
    
    svg += '</svg>';
    return svg;
}

// ==========================================
// FUNCIONES DE FAVORITOS
// ==========================================

function toggleFavorite(route) {
    const index = favorites.findIndex(function(f) {
        return f.id === route.id;
    });
    
    if (index > -1) {
        favorites.splice(index, 1);
        console.log('❌ Ruta eliminada de favoritos');
    } else {
        favorites.push(route);
        console.log('⭐ Ruta agregada a favoritos');
    }
    
    saveFavorites();
    displayFavorites();
    
    const origin = document.getElementById('origin').value;
    const dest = document.getElementById('destination').value;
    
    if (origin && dest) {
        calculateRoutes(origin, dest);
    }
}

function displayFavorites() {
    const section = document.getElementById('favoritesSection');
    const list = document.getElementById('favoritesList');
    
    if (favorites.length === 0) {
        section.style.display = 'none';
        return;
    }
    
    section.style.display = 'block';
    list.innerHTML = '';
    
    favorites.forEach(function(fav) {
        const item = document.createElement('div');
        item.className = 'favorite-item';
        item.innerHTML = `
            <div>
                <strong>${fav.from}</strong> → <strong>${fav.to}</strong><br>
                <small>${fav.totalTime} min • $${fav.totalCost}</small>
            </div>
            <button class="btn-remove" data-route-id="${fav.id}" data-i18n="remove">Eliminar</button>
        `;
        
        const btn = item.querySelector('.btn-remove');
        btn.addEventListener('click', function() {
            toggleFavorite(fav);
        });
        
        list.appendChild(item);
    });
    
    applyTranslations();
}

function saveFavorites() {
    const data = JSON.stringify(favorites);
    window._appStorage = window._appStorage || {};
    window._appStorage.favorites = data;
}

function loadFavorites() {
    try {
        if (window._appStorage && window._appStorage.favorites) {
            favorites = JSON.parse(window._appStorage.favorites);
            displayFavorites();
            console.log('✅ Favoritos cargados:', favorites.length);
        }
    } catch (e) {
        favorites = [];
        console.log('ℹ️ No hay favoritos guardados');
    }
}

// ==========================================
// FUNCIONES DE CONDICIONES
// ==========================================

function checkConditions() {
    const hour = new Date().getHours();
    const random = Math.random();
    
    activeConditions.hora_pico = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19);
    activeConditions.lluvia = random < 0.2;
    activeConditions.paro = random < 0.05;
    
    console.log('🌦️ Condiciones activas:', activeConditions);
    
    showConditionAlerts();
}

function showConditionAlerts() {
    const alertsDiv = document.getElementById('alerts');
    alertsDiv.innerHTML = '';
    
    if (activeConditions.hora_pico) {
        alertsDiv.innerHTML += `
            <div class="alert alert-warning">
                ⏰ <strong>Hora pico:</strong> Los tiempos pueden aumentar
            </div>
        `;
    }
    
    if (activeConditions.lluvia) {
        alertsDiv.innerHTML += `
            <div class="alert alert-info">
                🌧️ <strong>Lluvia:</strong> Demoras esperadas en algunas rutas
            </div>
        `;
    }
    
    if (activeConditions.paro) {
        alertsDiv.innerHTML += `
            <div class="alert alert-warning">
                🚫 <strong>Paro de transporte:</strong> Servicio limitado
            </div>
        `;
    }
}

// ==========================================
// FUNCIONES DE UI
// ==========================================

function showEmptyState() {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = `
        <div class="empty-state">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="40" stroke="currentColor" stroke-width="4"/>
                <path d="M30 50 L45 65 L70 35" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <h3 data-i18n="selectRoute">Selecciona origen y destino para ver rutas</h3>
        </div>
    `;
    applyTranslations();
}

function showAlert(message, type) {
    const alertsDiv = document.getElementById('alerts');
    const alert = document.createElement('div');
    alert.className = 'alert alert-' + type;
    alert.innerHTML = '⚠️ ' + message;
    alertsDiv.appendChild(alert);
    
    setTimeout(function() {
        alert.remove();
    }, 3000);
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', currentTheme);
    
    const themeBtn = document.getElementById('themeToggle');
    themeBtn.textContent = currentTheme === 'light' ? '🌙' : '☀️';
    
    console.log('🎨 Tema cambiado a:', currentTheme);
}

function toggleLanguage() {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    applyTranslations();
    
    const langBtn = document.getElementById('langToggle');
    langBtn.textContent = currentLang === 'es' ? '🇬🇧' : '🇩🇴';
    
    console.log('🌐 Idioma cambiado a:', currentLang);
}

function applyTranslations() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(function(el) {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang] && translations[currentLang][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'BUTTON') {
                el.value = translations[currentLang][key];
            } else {
                el.textContent = translations[currentLang][key];
            }
        }
    });
}

// ==========================================
// SERVICE WORKER PARA PWA
// ==========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        const swCode = `
            const CACHE_NAME = 'guaguatime-v1';
            const urlsToCache = ['/', '/index.html', '/styles.css', '/app.js'];

            self.addEventListener('install', event => {
                event.waitUntil(
                    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
                );
            });

            self.addEventListener('fetch', event => {
                event.respondWith(
                    caches.match(event.request).then(response => response || fetch(event.request))
                );
            });
        `;
        
        const blob = new Blob([swCode], { type: 'application/javascript' });
        const swUrl = URL.createObjectURL(blob);
        
        navigator.serviceWorker.register(swUrl)
            .then(function() {
                console.log('✅ Service Worker registrado');
            })
            .catch(function(err) {
                console.log('ℹ️ Service Worker no registrado:', err);
            });
    });
}

console.log('✅ Script cargado completamente');