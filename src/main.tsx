import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { chargerContenu } from "./admin/donnees";

// Contenu ajouté depuis l'admin : fusionné avant le premier rendu (voir admin/donnees.ts).
chargerContenu().finally(() => createRoot(document.getElementById("root")!).render(<App />));
