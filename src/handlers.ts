export async function handleUnlock(domain: string, key: string): Promise<string | null> {
    const newKey: string | null = await chrome.runtime.sendMessage({
        type: "unlock",
        domain,
        key
    });
    return newKey;
}

export async function handleRemove(domain: string, key: string): Promise<string | null> {
    const newKey: string | null = await chrome.runtime.sendMessage({
        type: "remove",
        domain,
        key
    });
    return newKey;
}