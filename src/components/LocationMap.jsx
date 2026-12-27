import TileLayer from "ol/layer/Tile";
import OLMap from "ol/Map";
import OSM from "ol/source/OSM";
import View from "ol/View";
import { useEffect, useRef } from "react";
import "ol/ol.css";

import Feature from "ol/Feature";
import Point from "ol/geom/Point";
import VectorLayer from "ol/layer/Vector";
import { fromLonLat } from "ol/proj";
import VectorSource from "ol/source/Vector";

const LocationMap = ({ lon, lat }) => {
	const mapRef = useRef(null);

	useEffect(() => {
		if (lon == null || lat == null) return;

		const coordinates = fromLonLat([lon, lat]);

		const pointFeature = new Feature({
			geometry: new Point(coordinates),
		});

		const view = new View({
			center: fromLonLat([0, 0]),
			zoom: 5,
		});

		const olMap = new OLMap({
			target: mapRef.current,
			layers: [
				new TileLayer({
					source: new OSM(),
				}),
				new VectorLayer({
					source: new VectorSource({
						features: [pointFeature],
					}),
					style: {
						"circle-radius": 8,
						"circle-fill-color": "#FFD600",
						"circle-stroke-color": "white",
						"circle-stroke-width": 2,
					},
				}),
			],
			view: view,
		});

		view.animate({
			center: coordinates,
			zoom: 7,
			duration: 1000,
		});

		return () => olMap.setTarget(undefined);
	}, [lon, lat]);

	return <div ref={mapRef} style={{ width: "100%", height: "400px" }} />;
};

export default LocationMap;
