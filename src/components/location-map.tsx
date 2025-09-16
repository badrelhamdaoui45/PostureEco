export function LocationMap() {
  const mapSrc = "https://www.google.com/maps?q=350+RUE+DE+LA+MAIRIE,01170+CESSY,France&output=embed&z=15";

  return (
    <div className="aspect-video w-full h-full bg-muted">
      <iframe
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src={mapSrc}
        title="Carte de localisation de PostureEco"
      ></iframe>
    </div>
  );
}
