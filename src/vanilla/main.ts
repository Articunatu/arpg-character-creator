import "../index.css";
import { createCharacterCreator } from "./components/character-creator";

const root = document.getElementById("root");
if (root) {
    const app = document.createElement("div");
    app.style.marginTop = "2rem";
    app.append(createCharacterCreator());
    root.append(app);
}
