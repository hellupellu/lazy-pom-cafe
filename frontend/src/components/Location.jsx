import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./Location.css";
import L from "leaflet";

function Location() {
  const position = [60.25813, 24.84423];
  const pomIcon = L.icon({
    iconUrl: "/pomlogo2.png",
    iconSize: [45, 45],
    iconAnchor: [22, 45],
    popupAnchor: [0, -45],
  });

  return (
    <section className="location" id="location">
      <h2>Location</h2>

      <div className="location-container">
        <div className="location-info">
          <h3>Find us:</h3>
          <p>Leiritie 1</p>
          <p>01600 Vantaa</p>

          <h3>Opening Hours:</h3>
          <p>Mon to Fri: 10:00 - 18:00</p>
          <p>Sat to Sun: 12:00 - 18:00</p>

          <h3>Contact:</h3>
          <p>Email: info@lazypomcafe.fi</p>
          <p>Phone: +358 123 456 789</p>
        </div>

        <div className="location-map">
          <MapContainer center={position} zoom={15} scrollWheelZoom={false}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={position} icon={pomIcon}>
              <Popup>Lazy Pom Cafe</Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </section>
  );
}

export default Location;
