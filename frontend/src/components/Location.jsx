import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./Location.css";
import { useState, useEffect } from "react";
import L from "leaflet";

/** Show the location of the cafe on a map and nearby bus departures. */
function Location() {
  const position = [60.25813, 24.84423];

  const [departures, setDepartures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /** Load nearby bus departures. */
  useEffect(() => {
    const getDepartures = async () => {
      try {
        const response = await fetch("/api/v1/hsl/departures");

        if (!response.ok) {
          throw new Error("Could not load departures");
        }

        const data = await response.json();
        setDepartures(data);
      } catch (error) {
        console.error(error);
        setError("Could not load bus departures.");
      } finally {
        setLoading(false);
      }
    };

    getDepartures();
  }, []);

  /** Create a custom map marker for the cafe. */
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

      <div className="location-departures">
        <h3>Nearby Bus Departures</h3>

        {loading && <p>Loading departures...</p>}
        {error && <p>{error}</p>}

        {!loading && !error && departures.length === 0 && (
          <p>No upcoming departures.</p>
        )}

        <div className="departures-list">
          {departures.map((departure, index) => (
            <div className="departure-item" key={index}>
              <strong>{departure.line}</strong>
              <span>{departure.destination}</span>
              <span>
                {new Date(departure.time * 1000).toLocaleTimeString("fi-FI", {
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: "Europe/Helsinki",
                })}
              </span>
              <span>{departure.stop}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Location;
