export const MapOverlay = () => {
  const loaderActive = useSignal(mapLoader);

  if (!loaderActive) return null;

  return (
    <div className="map_body-loader-overlay">
      <div className="map_body-custom-loader" />
    </div>
  );
};