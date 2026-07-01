import { useState } from 'react'
import { GoogleMap, useJsApiLoader } from '@react-google-maps/api'
import LocationMarker from './LocationMarker'
import LocationInfoBox from './LocationInfoBox'

const containerStyle = { width: '100vw', height: 'calc(100vh - 60px)' };
const defaultCenter = { lat: 37.7749, lng: -122.4194 };

const Map = ({ eventData = [], center = defaultCenter, zoom = 7 }) => {
    const [locationInfo, setLocationInfo] = useState(null);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY
  });

  if (!isLoaded) return null;

  const markers = eventData
    .filter(ev => ev.categories[0] && ev.categories[0].id === 'wildfires' && ev.geometry[0])
    .map(ev => (
      <LocationMarker
        key={ev.id}
        lat={ev.geometry[0].coordinates[1]}
        lng={ev.geometry[0].coordinates[0]} 
        onClick={() => setLocationInfo({ ID: ev.id, title: ev.title })}
      />
    ));

  return (
    <>
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={zoom}>
        {markers}
      </GoogleMap>
      {locationInfo && <LocationInfoBox info={locationInfo} />}
    </>
  );
};

export default Map;
