const paragraph = document.getElementById("site") as HTMLParagraphElement;
const url = new URL(window.location.href);
const site = url.searchParams.get("site");

paragraph.textContent = `
    You are trying to access ${site ?? "a forbidden site"}. 
    This site is blocked by the No Procrastination extension.
`;