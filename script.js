function initVisitorCounter() {
    const counter = document.getElementById("visitorCount");

    let visitorCount = localStorage.getItem("visitorCount");

    if (!visitorCount) visitorCount = 0;
    visitorCount++;

    localStorage.setItem("visitorCount", visitorCount);
    counter.textContent = visitorCount;

    console.log(`Telah menambahkan pengunjung : ${visitorCount}`);
}

window.addEventListener("load", initVisitorCounter);

function initMap() {
    const map = L.map("map").setView([-7.778271, 110.330338], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
    }).addTo(map);

    L.marker([-7.778271, 110.330338])
      .addTo(map)
      .bindPopup("<b>Kalasan, Yogyakarta</b><br>Indonesia")
      .openPopup();
}

window.addEventListener("load", initMap);
