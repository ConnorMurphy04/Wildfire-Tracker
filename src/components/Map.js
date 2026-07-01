import GoogleMapReact from 'google-map-react';
import LocationMarker from './LocationMarker';

const Map = ({ eventData = [], center = { lat: 37.7749, lng: -122.4194 }, zoom = 7 }) => {
    const markers = eventData.map(ev => {
        if(ev.categories[0].id === 'wildfires') {
            return <LocationMarker lat={ev.geometries[0].coordinates[1]} 
            lng={ev.geometries[0].coordinates[0]} />
        }
        return null
    })


  return (
    <div className="map">
        <GoogleMapReact
            bootstrapURLKeys={{ key: 'AIzaSyCB2j0V3f0mfASG9xB6OyjPed_he4tLz-A'}}
            defaultCenter={center}
            defaultZoom={zoom}
        >
            {markers}
        </GoogleMapReact>
    </div>
  )
}

export default Map
