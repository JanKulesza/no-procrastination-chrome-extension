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