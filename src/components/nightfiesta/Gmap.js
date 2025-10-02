import React from 'react'
import GoogleMapReact from 'google-map-react'
import LocModal from "./LocModals";
import {BoothsData} from "../../pages/night-fiesta";

export default function SimpleMap(){
  const defaultProps = {
    center: {
      lat: 1.340677,
      lng: 103.963153
    },
    zoom: 20
  };

  return (
    // Important! Always set the container height explicitly
    <div style={{ height: '100vh', width: '100%' }}>
      <GoogleMapReact
        bootstrapURLKeys={{ key: process.env.NEXT_PUBLIC_API_KEY }}
        defaultCenter={defaultProps.center}
        defaultZoom={defaultProps.zoom}
      >
          {BoothsData.map((marker, index) => {
          return(
              // eslint-disable-next-line react/jsx-key
            <LocModal
              lat={marker.lat}
              lng={marker.lng}
              booth={index+1}
              description={marker.description}
              photo={marker.photo}
            />
              )})}
      </GoogleMapReact>
    </div>
  );
}