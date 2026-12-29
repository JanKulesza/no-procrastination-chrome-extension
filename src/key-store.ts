import { genKey, hashKey } from "./keys.js";

async function getKeyHash(): Promise<string | null> {
    const { keyHash } = await chrome.storage.local.get<{ keyHash?: string }>("keyHash");
    return keyHash ?? null;
}

async function replaceKeyHash(): Promise<string> {
    const key = genKey();
    await chrome.storage.local.set({ keyHash: await hashKey(key) });
    return key;
}   

export async function createFirstKey(): Promise<string> {
    if (await getKeyHash()) {
        throw new Error("Key already exists");
    }

    return await replaceKeyHash();
}

export async function redeemKey(key: string): Promise<string | null> {
    const keyHash = await getKeyHash();
    if (keyHash === null) {
        return null;
    }

    const hashedKey = await hashKey(key);
    if (hashedKey !== keyHash) {
        return null;
    }

    return await replaceKeyHash();
}