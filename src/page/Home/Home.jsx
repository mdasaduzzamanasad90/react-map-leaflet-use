import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import data from "../../../public/warehouses.json"; // তোমার JSON ফাইল

// Map fly-to helper (arrow function)
const FlyToMarker = ({ position }) => {
  const map = useMap();
  if (position) {
    map.flyTo(position, 10, { duration: 1.5 });
  }
  return null;
};

// Leaflet default icon fix
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Main Home component (arrow function)
const Home = () => {
  const [search, setSearch] = useState("");
  const [selectedPosition, setSelectedPosition] = useState(null);

  const handleSearch = () => {
    const district = data.find(
      (d) => d.district.toLowerCase() === search.toLowerCase()
    );
    if (district) {
      setSelectedPosition([district.latitude, district.longitude]);
    } else {
      alert("District not found!");
    }
  };

  return (
    <div className="p-6 flex flex-col items-center bg-gray-50 h-screen">
      <h1 className="text-3xl font-bold mb-2 text-center">
        We are available in 64 districts
      </h1>
      <p className="text-lg mb-4 text-center">
        We deliver almost all over Bangladesh
      </p>

      {/* Search Box */}
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Search district..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input input-bordered"
        />
        <button className="btn btn-primary" onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* Map */}
      <MapContainer
        center={[23.685, 90.3563]}
        zoom={7}
        scrollWheelZoom={true}
        className="w-full max-w-5xl h-[600px] rounded-lg shadow-lg"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {data.map((district, idx) => (
          <Marker key={idx} position={[district.latitude, district.longitude]}>
            <Popup>
              <div>
                <h2 className="font-bold">{district.district}</h2>
                <p>City: {district.city}</p>
                <p>Covered Areas: {district.covered_area.join(", ")}</p>
                <a
                  href={district.flowchart}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 underline"
                >
                  Flowchart
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
        {selectedPosition && <FlyToMarker position={selectedPosition} />}
      </MapContainer>
    </div>
  );
};

export default Home;
