import { normalizeDomain } from "./domains.js";
import { createFirstKey, redeemKey } from "./key-store.js";
import { addDomain, getDomains, removeDomain } from "./storage.js";

// Resets to false when the page is reloaded
let removalEnabled = false;

const domainList = document.getElementById("domain-list") as HTMLUListElement;

async function renderDomains(): Promise<void> {
    const domains = await getDomains();

    const items = domains.map((domain) => {
        const item = document.createElement("li");
        item.textContent = domain;

        if (removalEnabled) {
            const button = document.createElement("button");
            button.textContent = "Remove";
            button.addEventListener("click", async () => {
                await removeDomain(domain);
                await renderDomains();
            });
            item.append(button);
        }

        return item;
    });

    domainList.replaceChildren(...items);
}

renderDomains();

// Add a site

const addForm = document.getElementById("add-form") as HTMLFormElement;
const domainInput = document.getElementById("domain-input") as HTMLInputElement;
const addError = document.getElementById("error-add-form") as HTMLElement;

addForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    addError.textContent = "";

    const domain = normalizeDomain(domainInput.value);
    if (!domain) {
        addError.textContent = "Please enter a valid domain.";
        return;
    }

    await addDomain(domain);
    domainInput.value = "";
    await renderDomains();
});

// Enable removal with the access key

const removalForm = document.getElementById("removal-form") as HTMLFormElement;
const removalInput = document.getElementById("removal-key-input") as HTMLInputElement;
const removalOutput = document.getElementById("removal-output") as HTMLElement;

removalForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const newKey = await redeemKey(removalInput.value);
    if (!newKey) {
        removalOutput.textContent = "Invalid key.";
        return;
    }

    removalEnabled = true;
    removalForm.hidden = true;
    removalOutput.textContent = `Removal enabled. Send this new key to a friend, it won't be shown again: ${newKey}`;
    await renderDomains();
});

// Create the first key

const createKeyButton = document.getElementById("create-key-button") as HTMLButtonElement;
const createKeyOutput = document.getElementById("create-key-output") as HTMLElement;

createKeyButton.addEventListener("click", async () => {
    try {
        const key = await createFirstKey();
        createKeyOutput.textContent = `Send this key to a friend, it won't be shown again: ${key}`;
    } catch {
        createKeyOutput.textContent = "A key has already been created.";
    }
});