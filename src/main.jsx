import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MouseFollower } from "react-mouse-follower";
import '../src/index.css';
import App from "../src/App";

const root = createRoot(document.querySelector('#root'));
root.render(
    <StrictMode>
        <MouseFollower />
        <App />
    </StrictMode>
);