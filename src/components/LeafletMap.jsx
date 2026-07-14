import React, { useEffect, useRef } from 'react';

export default function LeafletMap({ lat, lon, label }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    // Check if Leaflet is loaded from CDN
    if (!window.L || !mapContainerRef.current) return;

    const latitude = parseFloat(lat);
    const longitude = parseFloat(lon);

    if (isNaN(latitude) || isNaN(longitude)) return;

    // Clean up existing map instance if it exists
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Initialize map
    const map = window.L.map(mapContainerRef.current).setView([latitude, longitude], 13);
    mapInstanceRef.current = map;

    // Load OpenStreetMap tiles
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Setup default marker icons to avoid asset loading bugs
    const markerIcon = window.L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
    });

    // Add marker
    window.L.marker([latitude, longitude], { icon: markerIcon })
      .addTo(map)
      .bindPopup(label || 'Employee Location')
      .openPopup();

    // Clean up on unmount
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lat, lon, label]);

  return (
    <div 
      className="leaflet-map-wrapper"
      style={{ 
        height: "300px", 
        width: "100%", 
        borderRadius: "16px", 
        overflow: "hidden", 
        boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
        border: "1px solid rgba(255,255,255,0.18)"
      }}
    >
      <div ref={mapContainerRef} style={{ height: "100%", width: "100%" }} />
    </div>
  );
}
