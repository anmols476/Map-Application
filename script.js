// StAuth10244: I Anmol Singh, 000918363 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.StAuth10244: I John Doe, 123456 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.






// TODO: In future, could add a feature to search for places dynamically

const GOOGLE_MAPS_API_KEY = "AIzaSyBGAmdNcCGWvAvWvb1Ez1ObUJ81Iidg_dg";
let map, infoWindow;
let markers = [];
let directionsService, directionsRenderer;



const PLACES = [
  { name: "Bayfront Park", lat: 43.2706, lng: -79.8720, type: "park", desc: "Waterfront green space." },
  { name: "Gage Park", lat: 43.2411, lng: -79.8306, type: "park", desc: "Rose garden and fountain." },
  { name: "Dundurn Castle", lat: 43.2687, lng: -79.8874, type: "museum", desc: "Historic mansion." },
  { name: "Albion Falls", lat: 43.2006, lng: -79.8190, type: "waterfall", desc: "Cascade waterfall." },
  { name: "Webster’s Falls", lat: 43.2776, lng: -79.9482, type: "waterfall", desc: "Beautiful view of nature." },
  { name: "Mulberry Coffeehouse", lat: 43.2581, lng: -79.8719, type: "cafe", desc: "Cozy café downtown." },
  { name: "Smalls Coffee", lat: 43.2568, lng: -79.8674, type: "cafe", desc: "Quick espresso stop." },
  { name: "Royal Botanical Gardens", lat: 43.2903, lng: -79.9011, type: "park", desc: "Huge garden area." },
  { name: "Art Gallery of Hamilton", lat: 43.2563, lng: -79.8728, type: "museum", desc: "Modern art." },
  { name: "Pier 8", lat: 43.2730, lng: -79.8607, type: "park", desc: "Harbourfront area." }
];

// Initializes map and default markers
function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 43.2557, lng: -79.8711 },
    zoom: 12
  });

  infoWindow = new google.maps.InfoWindow();

  PLACES.forEach((place) => {
    const marker = new google.maps.Marker({
      position: { lat: place.lat, lng: place.lng },
      map,
      title: place.name
    });

    marker.addListener("click", () => {
      infoWindow.setContent(
        `<h6>${place.name}</h6><pgit commit -m "feat: add 10+ markers with info windows for Hamilton locations"
        place.desc}</p><small>${place.type}</small>`
      );
      infoWindow.open(map, marker);
    });
    markers.push({ marker, type: place.type });
  });
  directionsService = new google.maps.DirectionsService();
directionsRenderer = new google.maps.DirectionsRenderer({ map });
directionsRenderer.setPanel(document.getElementById("directionsPanel"));
updateDestinationList();
}

(function loadScript() {
  const s = document.createElement("script");
  s.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&callback=initMap`;
  s.async = true;
  s.defer = true;
  document.body.appendChild(s);
})();
let userMarker = null;

// Handles "My Location" button clickgi
function locateMe() {
  if (!navigator.geolocation) {
    alert("Geolocation not supported.");
    return;
  }
  navigator.geolocation.getCurrentPosition((pos) => {
    const { latitude, longitude } = pos.coords;
    const position = { lat: latitude, lng: longitude };

    if (userMarker) userMarker.setMap(null);
    userMarker = new google.maps.Marker({
      position,
      map,
      title: "My Location",
      icon: {
        url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png"
      }
    });

    map.panTo(position);
    map.setZoom(13);
  });
}
function filterMarkers(category) {
  markers.forEach(obj => {
    if (obj.type === category) {
      obj.marker.setMap(map);
    } else {
      obj.marker.setMap(null);
    }
  });
}

function showAll() {
  markers.forEach(obj => obj.marker.setMap(map));
}

function addNewPlace() {
  const name = document.getElementById('placeName').value.trim();
  const type = document.getElementById('placeType').value;
  const address = document.getElementById('placeAddress').value.trim();

  if (!name || !address) {
    alert("Please enter name and address");
    return;
  }

  const geocoder = new google.maps.Geocoder();
  geocoder.geocode({ address }, (results, status) => {
    if (status === "OK") {
      const location = results[0].geometry.location;
      const marker = new google.maps.Marker({
        position: location,
        map,
        title: name
      });

      markers.push({ marker, type });

      const info = new google.maps.InfoWindow({
        content: `<h6>${name}</h6><p>Type: ${type}</p><p>${address}</p>`
      });
      marker.addListener("click", () => info.open(map, marker));

      map.panTo(location);
      alert("New place added!");
    } else {
      alert("Geocoding failed: " + status);
    }
  });
}

function updateDestinationList() {
  const destSelect = document.getElementById("destSelect");
  destSelect.innerHTML = "";
  markers.forEach((obj, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = obj.marker.getTitle();
    destSelect.appendChild(opt);
  });
}

function getDirections() {
  if (!userMarker) {
    alert("Please click 'My Location' first.");
    return;
  }
  const idx = document.getElementById("destSelect").value;
  const destination = markers[idx].marker.getPosition();

  const request = {
    origin: userMarker.getPosition(),
    destination,
    travelMode: google.maps.TravelMode.DRIVING
  };

  directionsService.route(request, (result, status) => {
    if (status === "OK") {
      directionsRenderer.setDirections(result);
    } else {
      alert("Directions failed: " + status);
    }
  });
}



