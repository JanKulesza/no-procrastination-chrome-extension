function toHex(bytes: Uint8Array): string {
    return Array.from(bytes)
        .map(b => b.toString(16).padStart(2, "0"))
        .join("")
}

export function genKey(): string {
    return toHex(crypto.getRandomValues(new Uint8Array(16)));
}

export async function hashKey(key: string): Promise<string> {
    const encoded = new TextEncoder().encode(key.trim().toLowerCase());
    const hash = await crypto.subtle.digest("SHA-256", encoded);
    return toHex(new Uint8Array(hash));
}