import React, {useEffect, useRef} from 'react';
import Map from 'ol/Map';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import View from 'ol/View';
import {useGeographic} from "ol/proj";

function MapComponent(props) {

    const mapRef = useRef(null);

    useGeographic();

    useEffect(()=>{}, [home])
        const map = new Map({
            target: mapRef.current,
            layers:[new TileLayer({source: new OSM()}),],
            view: new View(
                {
                    centered: [21,52.23], zoom: 6
                }
            )
        })


    return (
        <div className='mapComponent' ref={mapRef} style={{height: '100vh'}}></div>
    );
}

export default MapComponent;