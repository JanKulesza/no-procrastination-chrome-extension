export async function getDomains(): Promise<string[]> {
    const {domains} = await chrome.storage.local.get<{domains?: string[]}>("domains");
    return domains ?? [];
}

export async function addDomain(domain: string): Promise<void> {
    const domains = await getDomains();
    
    if(domains.includes(domain)) {
        return;
    }

    await chrome.storage.local.set({ domains: [...domains, domain] });
}

export async function removeDomain(domain: string): Promise<void> {
    const domains = await getDomains();
    await chrome.storage.local.set({ domains: domains.filter(d => d !== domain) });
}

export async function getUnlocks(): Promise<Record<string, number>> {
    const {unlocks} = await chrome.storage.local.get<{unlocks?: Record<string, number>}>("unlocks");
    return unlocks ?? {};
}

export async function saveUnlocks(unlocks: Record<string, number>): Promise<void> {
  await chrome.storage.local.set({ unlocks });
}

export async function addUnlock(domain: string, until: number): Promise<void> {
    const unlocks = await getUnlocks();
    await saveUnlocks({ ...unlocks, [domain]: until });
}