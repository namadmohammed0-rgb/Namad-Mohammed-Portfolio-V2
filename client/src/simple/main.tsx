import { createRoot } from "react-dom/client";
import SimplePortfolio from "./SimplePortfolio";
import "@fontsource/figtree/latin-400.css";
import "@fontsource/figtree/latin-500.css";
import "@fontsource/figtree/latin-600.css";
import "@fontsource/figtree/latin-700.css";
import "./simple.css";

createRoot(document.getElementById("root")!).render(<SimplePortfolio />);
