import React, {useRef, useEffect} from 'react';
import Map from "ol/Map";
import TileLayer from "ol/layer/Tile";
import View from "ol/View";
import OSM from 'ol/source/OSM';
import {useGeographic} from 'ol/proj';
import "ol/ol.css";
import {TileWMS} from "ol/source";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import GeoJSON from "ol/format/GeoJSON";
import {Style, Stroke, Fill, Circle} from 'ol/style';
import LayerSwitcher from 'ol-layerswitcher';
import LayerGroup from "ol/layer/Group";
import 'ol-layerswitcher/dist/ol-layerswitcher.css'
import './MapComponent.css'

function MapComponent() {
    const mapRef = useRef(null);

    useGeographic()
    useEffect(
        () => {
            const map = new Map({
                    target: mapRef.current,
                    layers: [
                        new LayerGroup({
                            title: 'mapa bazowa OSM',
                            layers: [new TileLayer({
                                source: new OSM(),
                            }),
                            ]
                        }),
                        new LayerGroup({
                            title: 'warstwy WMS',
                            layers: [new TileLayer({
                                title: 'kafelki WMS',
                                source: new TileWMS({
                                    url: 'http://localhost:9004/geoserver/prge/wms?',
                                    params: {
                                        'LAYERS': 'prge:prge_grupa_warstw',
                                        'TILED': true
                                    },
                                    serverType: 'geoserver',
                                    transition: 0
                                })
                            }),
                            ]
                        }),
                        new LayerGroup({
                            title: 'warstwy WFS',
                            layers: [
                                new VectorLayer({
                                    title: 'ADMS_WFS',
                                    source: new VectorSource({
                                        format: new GeoJSON(),
                                        url: 'http://localhost:9004/geoserver/prge/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=prge%3AOT_ADMS_P&outputFormat=application%2Fjson&srsName=EPSG:4326'
                                    }),
                                    style: new Style({
                                        image: new Circle({
                                            radius: 6,
                                            fill: new Fill({
                                                color: '#30507a'
                                            }),
                                            stroke: new Stroke({
                                                color: '#1b72e1',
                                                width: 2
                                            })
                                        })
                                    })
                                })
                            ]
                        })
                    ],
                view: new View
            ({
                center: [21, 52],
                zoom: 6,
            })
        });

    const layerSwitcher = new LayerSwitcher({
        activation: 'click',
        startActive: true,
        groupSelectStyle: 'children',
        reverse: true
    })
    map.addControl(layerSwitcher)

    return () => {
        map.removeControl(layerSwitcher)
        map.setTarget(null)
    }
}

,
[]
)

return (
    <div className='mapComponent' ref={mapRef} style={{height: '100vh'}}></div>
);
}

export default MapComponent;