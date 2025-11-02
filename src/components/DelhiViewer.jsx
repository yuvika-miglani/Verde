
import React, { useEffect, useRef } from "react";
import { Viewer, Cartesian3, Ion, Cesium3DTileset } from "cesium";
import "cesium/Widgets/widgets.css";

Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIyMGM3ODA0Ny1kY2ZmLTQxM2MtYmVhMy0wZGIwM2U5ZTU5NjciLCJpZCI6MzUwMDIxLCJpYXQiOjE3NjAzNTU5ODB9.0VFxOAqUGmmMoAxcJCRGSsEejj6AikQAmR4CIsjrNaY";

const DelhiViewer = ({ interventions, onInterventionAdd, selectedIntervention }) => {
  const cesiumContainer = useRef(null);
  const viewerRef = useRef(null);

  useEffect(() => {
    if (!cesiumContainer.current || viewerRef.current) return;

    const initViewer = async () => {
      const viewer = new Viewer(cesiumContainer.current, {
        terrainProvider: null,
        imageryProvider: undefined,
        shouldAnimate: true,
        timeline: false,
        animation: false,
      });
      viewerRef.current = viewer;

      // Set camera over Delhi
      viewer.camera.setView({
        destination: Cartesian3.fromDegrees(77.209, 28.6139, 5000),
        orientation: { heading: 0, pitch: -0.5, roll: 0 },
      });

      // Load 3D Tiles
      const tileset = await Cesium3DTileset.fromIonAssetId(96178);
      viewer.scene.primitives.add(tileset);
      await tileset.readyPromise;
      viewer.zoomTo(tileset);
    };

    initViewer();

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  return <div ref={cesiumContainer} className="cesium-container" />;
};

export default DelhiViewer;

