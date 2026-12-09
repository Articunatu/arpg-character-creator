import { createCharacterCreator } from "./src/components/character-creator";
import { createCharacterSheet, type CharacterSheetData } from "./src/components/character-sheet";

const root = document.getElementById("root");
if (root) {
    const editor = document.createElement("div");
    editor.style.marginTop = "2rem";
    editor.append(createCharacterCreator(characterSheet => {
        history.pushState({ characterSheet }, "", "#character-sheet");
        renderPage();
    }));

    function renderPage() {
        const characterSheet: CharacterSheetData | undefined = history.state?.characterSheet;
        if (location.hash === "#character-sheet" && characterSheet) {
            const sheet = createCharacterSheet(characterSheet, () => history.back());
            root?.replaceChildren(sheet);
            sheet.focus();
            return;
        }
        root?.replaceChildren(editor);
        editor.querySelector<HTMLButtonElement>(".view-character-sheet")?.focus();
    }

    window.addEventListener("popstate", renderPage);
    renderPage();
}
