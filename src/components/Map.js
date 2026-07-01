import GoogleMapReact from 'google-map-react';
import LocationMarker from './LocationMarker';

const Map = ({ center = { lat: 37.7749, lng: -122.4194 }, zoom = 7 }) => {
  return (
    <div className="map">
        <GoogleMapReact
            bootstrapURLKeys={{ key: 'AIzaSyCB2j0V3f0mfASG9xB6OyjPed_he4tLz-A'}}
            defaultCenter={center}
            defaultZoom={zoom}
        >
            <LocationMarker lat={center.lat} lng={center.lng} />
        </GoogleMapReact>
    </div>
  )
}

export default Map
