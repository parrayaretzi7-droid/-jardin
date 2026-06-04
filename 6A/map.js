// Inicializar el mapa cuando se cargue la pÃ¡gina
document.addEventListener('DOMContentLoaded', function() {
    // Verificamos si el elemento del mapa existe antes de inicializarlo
    if (document.getElementById('map')) {
        // La funciÃ³n initMap serÃ¡ llamada por la API de Google Maps cuando se cargue
        window.initMap = initMap;
    }
});

function initMap() {
    // Coordenadas de La Paz, BCS
    const laPazCoordinates = { lat: 24.1199, lng: -110.3305 };
    
    // Crear el mapa centrado en La Paz con estilo personalizado
    const map = new google.maps.Map(document.getElementById('map'), {
        zoom: 13,
        center: laPazCoordinates,
        mapTypeControl: true,
        streetViewControl: true,
        fullscreenControl: true,
        styles: [
            {
                "featureType": "water",
                "elementType": "geometry",
                "stylers": [
                    { "color": "#0077b6" }
                ]
            },
            {
                "featureType": "landscape",
                "elementType": "geometry",
                "stylers": [
                    { "color": "#f8f9fa" }
                ]
            }
        ]
    });
    
    // Definir puntos de interÃ©s por categorÃ­as
    const locations = [
        // Playas
        { 
            name: 'Playa Balandra', 
            position: { lat: 24.3235, lng: -110.3265 }, 
            type: 'beach',
            description: 'Considerada una de las playas mÃ¡s hermosas de MÃ©xico, con aguas cristalinas y su famosa formaciÃ³n rocosa "El Hongo".'
        },
        { 
            name: 'Playa El Tecolote', 
            position: { lat: 24.3366, lng: -110.3014 }, 
            type: 'beach',
            description: 'Playa con arena blanca y aguas turquesas, ideal para nadar y practicar deportes acuÃ¡ticos.'
        },
        { 
            name: 'Playa El Coromuel', 
            position: { lat: 24.1727, lng: -110.3249 }, 
            type: 'beach',
            description: 'Playa familiar con aguas tranquilas, perfecta para niÃ±os y principiantes en deportes acuÃ¡ticos.'
        },
        
        // Atracciones
        { 
            name: 'MalecÃ³n de La Paz', 
            position: { lat: 24.1583, lng: -110.3131 }, 
            type: 'attraction',
            description: 'Un paseo marÃ­timo de 5 km con esculturas, restaurantes y vistas impresionantes del atardecer sobre el Mar de CortÃ©s.'
        },
        { 
            name: 'Catedral de Nuestra SeÃ±ora de La Paz', 
            position: { lat: 24.1617, lng: -110.3136 }, 
            type: 'attraction',
            description: 'Hermoso templo construido en 1861 con una arquitectura Ãºnica y un importante valor histÃ³rico para la ciudad.'
        },
        { 
            name: 'Museo de la Ballena', 
            position: { lat: 24.1645, lng: -110.3142 }, 
            type: 'attraction',
            description: 'Museo dedicado a la conservaciÃ³n de las ballenas y la vida marina del Mar de CortÃ©s.'
        },
        
        // Actividades
        { 
            name: 'Isla EspÃ­ritu Santo', 
            position: { lat: 24.4500, lng: -110.3667 }, 
            type: 'activity',
            description: 'Reserva de la Biosfera de la UNESCO con playas vÃ­rgenes, acantilados y una colonia de lobos marinos para nadar junto a ellos.'
        },
        { 
            name: 'Ãrea de TiburÃ³n Ballena', 
            position: { lat: 24.2000, lng: -110.3000 }, 
            type: 'activity',
            description: 'Zona donde se pueden realizar tours para nadar con el tiburÃ³n ballena de octubre a febrero.'
        },
        
        // Restaurantes
        { 
            name: 'Restaurante Bismarkcito', 
            position: { lat: 24.1590, lng: -110.3125 }, 
            type: 'restaurant',
            description: 'Famoso restaurante de mariscos con vista al malecÃ³n, conocido por sus tacos de pescado y cocteles de mariscos.'
        },
        { 
            name: 'Restaurante El Zarape', 
            position: { lat: 24.1605, lng: -110.3140 }, 
            type: 'restaurant',
            description: 'Restaurante tradicional mexicano con platillos tÃ­picos de la regiÃ³n y ambiente familiar.'
        }
    ];
    
    // Crear marcadores por categorÃ­a
    const markers = {
        beach: [],
        attraction: [],
        activity: [],
        restaurant: []
    };
    
    // Iconos personalizados para cada tipo de lugar
    const icons = {
        beach: {
            url: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png',
            name: 'Playas'
        },
        attraction: {
            url: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png',
            name: 'Atracciones'
        },
        activity: {
            url: 'https://maps.google.com/mapfiles/ms/icons/green-dot.png',
            name: 'Actividades'
        },
        restaurant: {
            url: 'https://maps.google.com/mapfiles/ms/icons/yellow-dot.png',
            name: 'Restaurantes'
        }
    };
    
    // Ventana de informaciÃ³n Ãºnica para reutilizar
    const infoWindow = new google.maps.InfoWindow();
    
    // AÃ±adir marcadores al mapa
    locations.forEach(location => {
        const marker = new google.maps.Marker({
            position: location.position,
            map: map,
            title: location.name,
            icon: icons[location.type].url
        });
        
        // Guardar marcador en su categorÃ­a
        markers[location.type].push(marker);
        
        // AÃ±adir evento de clic para mostrar informaciÃ³n
        marker.addListener('click', () => {
            infoWindow.setContent(`
                <div class="info-window">
                    <h3>${location.name}</h3>
                    <p>${location.description}</p>
                </div>
            `);
            infoWindow.open(map, marker);
        });
    });
    
    // Crear botones de filtro en el DOM
    const filtersContainer = document.querySelector('.map-filters');
    if (filtersContainer) {
        // BotÃ³n para mostrar todos los marcadores
        const allButton = document.createElement('button');
        allButton.textContent = 'Todos';
        allButton.className = 'map-filter-btn active';
        allButton.addEventListener('click', () => {
            toggleMarkers('all');
            setActiveButton(allButton);
        });
        filtersContainer.appendChild(allButton);
        
        // Botones para cada categorÃ­a
        Object.keys(icons).forEach(type => {
            const button = document.createElement('button');
            button.textContent = icons[type].name;
            button.className = 'map-filter-btn';
            button.addEventListener('click', () => {
                toggleMarkers(type);
                setActiveButton(button);
            });
            filtersContainer.appendChild(button);
        });
    }
    
    // FunciÃ³n para mostrar/ocultar marcadores segÃºn el filtro
    function toggleMarkers(type) {
        Object.keys(markers).forEach(category => {
            const isVisible = type === 'all' || category === type;
            markers[category].forEach(marker => {
                marker.setVisible(isVisible);
            });
        });
    }
    
    // FunciÃ³n para marcar el botÃ³n activo
    function setActiveButton(activeButton) {
        const buttons = document.querySelectorAll('.map-filter-btn');
        buttons.forEach(button => {
            button.classList.remove('active');
        });
        activeButton.classList.add('active');
    }
}