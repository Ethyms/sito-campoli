const extraAnswer = "Ori";

const extraAnswerForm = document.getElementById("extraAnswerForm");
const extraAnswerInput = document.getElementById("extraAnswerInput");
const extraSubmitButton = document.getElementById("extraSubmitButton");
const extraFeedback = document.getElementById("extraFeedback");
const bonusPrize = document.getElementById("bonusPrize");
const bonusPrizeAddress = document.getElementById("bonusPrizeAddress");
const copyBonusAddressButton = document.getElementById("copyBonusAddressButton");
const copyBonusAddressFeedback = document.getElementById("copyBonusAddressFeedback");

function normalizeExtraAnswer(value) {
    return value
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toUpperCase();
}

extraAnswerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (normalizeExtraAnswer(extraAnswerInput.value) === normalizeExtraAnswer(extraAnswer)) {
        extraFeedback.textContent = "Esatto! I Sommonte hanno vinto Ori.";
        extraFeedback.className = "feedback success";
        extraAnswerInput.disabled = true;
        extraSubmitButton.disabled = true;
        bonusPrize.hidden = false;
        return;
    }

    extraFeedback.textContent = extraAnswerInput.value.trim()
        ? "Risposta sbagliata! Riprova."
        : "Inserisci una risposta!";
    extraFeedback.className = "feedback error";
    extraAnswerInput.focus();
});

copyBonusAddressButton.addEventListener("click", async () => {
    try {
        if (!navigator.clipboard) {
            throw new Error("Clipboard API non disponibile");
        }

        await navigator.clipboard.writeText(bonusPrizeAddress.textContent.trim());
        copyBonusAddressFeedback.textContent = "Indirizzo copiato!";
        copyBonusAddressFeedback.className = "copy-feedback success";
    } catch {
        copyBonusAddressFeedback.textContent =
            "Non riesco a copiare l'indirizzo. Seleziona e copia il testo manualmente.";
        copyBonusAddressFeedback.className = "copy-feedback error";
    }
});
