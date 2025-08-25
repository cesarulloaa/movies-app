import { MapContainer, Marker, Popup, TileLayer, useMapEvents } from 'react-leaflet';
import { useState } from 'react';
import type Coordinate from './Coordinate.model';



export default function Mapa(props: MapaProps) {

  const [coordinates, setCoordinates] = useState<Coordinate[] | undefined>(props.coordiinate);

  return (
    <MapContainer center={[18.506805852206554, -69.85675527142165]} zoom={13} scrollWheelZoom={true} style={{ height: "400px", width: "100%" }}>
      {/* Aquí puedes agregar marcadores, capas, etc. */}
      <TileLayer
        attribution='React Movies WebApp'
        url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'

      />

      <ClickMap setPoint={coordinate => {
        setCoordinates([coordinate]);
        if (props.selectedPlace) {
          props.selectedPlace(coordinate);
        }
      }} />

      {coordinates?.map(coordinate => <Marker key={coordinate.latitude + coordinate.longitude}
        position={[coordinate.latitude, coordinate.longitude]}>
        {coordinate.message ? <Popup>{coordinate.message}</Popup> : undefined}
      </Marker>)}

    </MapContainer>
  )
}

interface MapaProps {
  selectedPlace?: (coordinate: Coordinate) => void; // Función para establecer las coorden
  coordiinate?: Coordinate[]; // Opcional, si se quiere mostrar un marcador inicial
}

function ClickMap(props: ClickMapProps) {
  useMapEvents({
    click: (event) => {
      props.setPoint?.({ latitude: event.latlng.lat, longitude: event.latlng.lng } as Coordinate);
      console.log(event.latlng);
    }
  });
  return null;
}

interface ClickMapProps {
  setPoint?: (coordinate: Coordinate) => void; // Función para establecer las coordenadas del punto
}
