import "aframe";
import React from "react";
import "./VirtualTour.css";

export default function VirtualTour() {
  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <a-scene embedded vr-mode-ui="enabled: false">
        <a-sky src={process.env.PUBLIC_URL + "/gallery/temple360.png"}></a-sky>
      </a-scene>
    </div>
  );
}
