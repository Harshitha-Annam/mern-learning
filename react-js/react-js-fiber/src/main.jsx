import App from "./App";
import "./index.css"
import { createRoot } from "react-dom/client"

const rootDivElement = document.getElementById("root");

const app = createRoot(rootDivElement);
app.render(
    <App />
)


// npm create vite@latest <project-name>