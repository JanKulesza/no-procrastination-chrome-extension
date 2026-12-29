import { normalizeDomain } from "./domains.js";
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
    const error = document.getElementById("error") as HTMLElement;
    error.textContent = "";
    const input = document.getElementById("domain-input") as HTMLInputElement;
    const normalizedDomain = normalizeDomain(input.value);

    if(!normalizedDomain) {
        error.textContent = "Please enter a valid domain.";
        return;
    }

    await addDomain(normalizedDomain);
    input.value = "";
    await renderDomains();
});