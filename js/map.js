
/* ========================================
   1. LEAFLET MAP LOCATIONS
   Add your pictures inside the images folder.
======================================== */

const locations = [
    {
        id: "01",
        name: "Home",
        lat: 8.31463023218631,
        lng: 124.85917731496778,
        image: "images/home.jpg"
    },
    {
        id: "02",
        name: "Northern Bukidnon State College",
        lat: 8.36101439492575,
        lng: 124.86775643255302,
        image: "images/nbsc.jpg"
    },
    {
        id: "03",
        name: "Jollibee Manolo Fortich",
        lat: 8.367431733606853,
        lng: 124.86533208969597,
        image: "images/jollibee.jpg"
    },
    {
        id: "04",
        name: "Bible Baptist Church, Sankanan, Manolo Fortich",
        lat: 8.314093232961552,
        lng: 124.8601747975093,
        image: "images/church.jpg"
    },
    {
        id: "05",
        name: "Prince HyperMart Manolo Fortich",
        lat: 8.367362375105118,
        lng: 124.86713731427572,
        image: "images/prince-hypermart.jpg"
    },
    {
        id: "06",
        name: "Mr. DIY Manolo Fortich",
        lat: 8.3675023444487,
        lng: 124.86602390967415,
        image: "images/mr-diy.jpg"
    },
    {
        id: "07",
        name: "Manolo Fortich Gymnasium",
        lat: 8.36843242738235,
        lng: 124.86670492069591,
        image: "images/gymnasium.jpg"
    },
    {
        id: "08",
        name: "Manolo Fortich Centennial Plaza",
        lat: 8.368029635838065,
        lng: 124.86632000143354,
        image: "images/centennial-plaza.jpg"
    },
    {
        id: "09",
        name: "Manolo Fortich National High School",
        lat: 8.367781292364237,
        lng: 124.86075804712247,
        image: "images/national-high-school.jpg"
    },
    {
        id: "10",
        name: "Manolo Fortich Central Elementary School",
        lat: 8.368131483307232,
        lng: 124.86434020133716,
        image: "images/elementary-school.jpg"
    },
    {
        id: "11",
        name: "Manolo Fortich Police Station",
        lat: 8.369482242711513,
        lng: 124.86805576465524,
        image: "images/police-station.jpg"
    },
    {
        id: "12",
        name: "Manolo Fortich Fire Station",
        lat: 8.369334746758186,
        lng: 124.86784830104148,
        image: "images/fire-station.jpg"
    }
];


/* ========================================
   2. INITIALIZE LEAFLET MAP
======================================== */

const mapElement = document.getElementById("location-map");

if (mapElement && window.L) {

    // Create map with mouse-wheel zoom enabled
    const map = L.map("location-map", {
        scrollWheelZoom: true,
        zoomControl: true
    });

    // Position zoom buttons
    map.zoomControl.setPosition("topleft");


    /* ========================================
       3. MAP TILE LAYERS
       Street View and Satellite View
    ======================================== */

    // Street View - OpenStreetMap
    const streetLayer = L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
        }
    );

    // Satellite View - Esri World Imagery
    const satelliteLayer = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
            maxZoom: 19,
            attribution:
                'Tiles &copy; <a href="https://www.esri.com/" target="_blank" rel="noopener noreferrer">Esri</a>'
        }
    );

    // Set Street View as the default map
    streetLayer.addTo(map);

    // Create the map layer switcher
    const baseMaps = {
        "Street View": streetLayer,
        "Satellite View": satelliteLayer
    };

    // Display the layer switcher
    L.control.layers(baseMaps, null, {
        position: "topright",
        collapsed: false
    }).addTo(map);


    /* ========================================
       4. CREATE MARKERS
    ======================================== */

    const markerGroup = L.featureGroup();
    const markers = {};

    locations.forEach((place) => {

        // Create marker for each location
        const marker = L.marker([
            place.lat,
            place.lng
        ]).addTo(map);

        // Add popup with location picture
        marker.bindPopup(`
            <div class="map-popup">

                <img
                    src="${place.image}"
                    alt="${place.name}"
                    class="map-popup-image"
                    onerror="this.style.display='none'"
                >

                <div class="map-popup-info">
                    <span class="map-popup-number">
                        LOCATION ${place.id}
                    </span>

                    <strong>${place.name}</strong>
                </div>

            </div>
        `);

        // Add marker to the marker group
        marker.addTo(markerGroup);

        // Store marker using its location ID
        markers[place.id] = marker;
    });


    /* ========================================
       5. FIT MAP TO ALL MARKERS
    ======================================== */

    map.fitBounds(
        markerGroup.getBounds().pad(0.12)
    );


    /* ========================================
       6. CREATE LOCATION LIST
    ======================================== */

    const list = document.getElementById("location-list");

    if (list) {

        locations.forEach((place) => {

            // Create location button
            const button = document.createElement("button");

            button.className = "location-button";
            button.type = "button";

            // Display location name without coordinates
            button.innerHTML = `
                <span class="location-index">${place.id}</span>

                <span>
                    <strong>${place.name}</strong>
                    <small>View location on map</small>
                </span>
            `;


            /* ========================================
               7. LOCATION BUTTON CLICK EVENT
            ======================================== */

            button.addEventListener("click", () => {

                // Remove selected class from all buttons
                document.querySelectorAll(".location-button")
                    .forEach((item) => {
                        item.classList.remove("selected");
                    });

                // Highlight the selected location
                button.classList.add("selected");

                // Move map to the selected location
                map.setView([
                    place.lat,
                    place.lng
                ], 17);

                // Open the corresponding marker popup
                markers[place.id].openPopup();
            });


            // Add button to the location list
            list.appendChild(button);


            /* ========================================
               8. MARKER CLICK EVENT
            ======================================== */

            markers[place.id].on("click", () => {

                // Remove selected class from all buttons
                document.querySelectorAll(".location-button")
                    .forEach((item) => {
                        item.classList.remove("selected");
                    });

                // Highlight the corresponding location button
                button.classList.add("selected");
            });

        });

    }


/* ========================================
   9. MAP LOADING ERROR HANDLING
======================================== */

} else if (mapElement) {

    mapElement.textContent =
        "The map could not load. Please check your internet connection and refresh the page.";
}
