import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import keycloak from "./keycloak";

const root = ReactDOM.createRoot(document.getElementById("root"));

// Test với onLoad:  "check-sso" trước
keycloak
  .init({
    onLoad: "check-sso", // Không bắt buộc login ngay
    checkLoginIframe: false,
  })
  .then((authenticated) => {
    console.log("Authenticated:", authenticated);

    root.render(
      <React. StrictMode>
        <App keycloak={keycloak} authenticated={authenticated} />
      </React.StrictMode>
    );
  })
  .catch((err) => {
    console.error("Init failed:", err);
    
    root.render(
      <div>
        <h1>Error</h1>
        <pre>{JSON.stringify(err, null, 2)}</pre>
      </div>
    );
  });