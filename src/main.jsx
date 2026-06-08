import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./app/router/router.jsx";
import { useJsApiLoader } from "@react-google-maps/api";
// import { LoadScript } from "@react-google-maps/api";
import "./styles/index.css";

const LIBRARIES = ["places"];

createRoot(document.getElementById("root")).render(
  <StrictMode>
     {/* <LoadScript
      googleMapsApiKey={import.meta.env.VITE_GOOGLE_API_KEY}
      libraries={LIBRARIES}
      
    > */}
    <RouterProvider router={router} />
     {/* </LoadScript> */}
  </StrictMode>,
);
