import App from "./App";
import "../src/App.css";

const { createRoot } = require("react-dom/client");

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);


root.render(<App/>);