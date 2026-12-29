import { normalizeDomain } from "./domains.js";
import { createFirstKey } from "./key-store.js";
import { addDomain, getDomains } from "./storage.js";

async function renderDomains() {
    const domainList = document.getElementById("domain-list") as HTMLUListElement;
    const domains = await getDomains();
    const items = domains.map(domain => {
        const li = document.createElement("li");
        li.textContent = domain;
        return li;
    });

    domainList.replaceChildren(...items);
}

renderDomains();

const form = document.getElementById("add-form") as HTMLFormElement;

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const error = document.getElementById("error-add-form") as HTMLElement;
    error.textContent = "";
    const input = document.getElementById("domain-input") as HTMLInputElement;
    const normalizedDomain = normalizeDomain(input.value);

    if (!normalizedDomain) {
        error.textContent = "Please enter a valid domain.";
        return;
    }

    await addDomain(normalizedDomain);
    input.value = "";
    await renderDomains();
});

const createKeyButton = document.getElementById("create-key-button") as HTMLButtonElement;
const keyOutput = document.getElementById("create-key-output") as HTMLElement;
const keyError = document.getElementById("error-create-key") as HTMLElement

createKeyButton.addEventListener("click", async () => {
    try {
        const key = await createFirstKey();
        keyOutput.textContent = `Your key is: ${key}. Please save it somewhere safe.`;
    }
    catch (e) {
        keyError.textContent = e instanceof Error ? e.message : "An error occurred while creating the key.";
    }
});
