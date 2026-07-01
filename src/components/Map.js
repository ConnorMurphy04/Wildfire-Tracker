import GoogleMapReact from 'google-map-react';

const Map = ({ center, zoom }) => {
  return (
    <div className="map">
        <GoogleMapReact
            bootstrapURLKeys={{ key: 'AIzaSyCB2j0V3f0mfASG9xB6OyjPed_he4tLz-A'}}
            defaultCenter={center}
            defaultZoom={zoom}
        >

        </GoogleMapReact>
    </div>
  )
}

Map.defaultProps = {
    center: {
        lat: 37.7749,
        lng: -122.4194
    },
    zoom: 7
}

export default Map
