const paragraph = document.getElementById("site") as HTMLParagraphElement;
const url = new URL(window.location.href);
const site = url.searchParams.get("site");

paragraph.textContent = `
    You are trying to access ${site ?? "a forbidden site"}. 
    This site is blocked by the No Procrastination extension.
`;

const unlockButton = document.getElementById("unlock-button") as HTMLButtonElement;

unlockButton.addEventListener("click", async () => {
    const input = document.getElementById("key-input") as HTMLInputElement;
    const outputParagraph = document.getElementById("unlock-output") as HTMLParagraphElement;
    const link = document.getElementById("unlock-link") as HTMLAnchorElement;

    outputParagraph.textContent = "";
    link.textContent = "";
    link.href = "";

    if (!site) {
        outputParagraph.textContent = "No site specified.";
        return;
    }

    const newKey: string | null = await chrome.runtime.sendMessage({
        type: "unlock",
        domain: site,
        key: input.value,
    });

    if (!newKey) {
        outputParagraph.textContent = "Invalid key.";
        return;
    }
    document.querySelector("h1")!.textContent = "This site is open";
    paragraph.textContent = "";
    outputParagraph.textContent = `Site unlocked successfully! Your new key: ${newKey} send it to your friend to unlock the site later.`;
    link.textContent = "Click here to continue to the site.";
    link.href = `https://${site}`;
    unlockButton.disabled = true;
});