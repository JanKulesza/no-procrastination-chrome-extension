const BLOCKED_DOMAINS = [
    "facebook.com",
    "twitter.com"
];

function createRule(domain: string, idx: number): chrome.declarativeNetRequest.Rule {
    return {
        id: idx + 1,
        action: {
            type: "redirect",
            redirect: { extensionPath: `/blocked.html?site=${domain}` }
        },
        condition: {
            requestDomains: [domain],
            resourceTypes: ["main_frame"]
        }
    };
}

async function syncRules(domains: string[]): Promise<void> {
    const removeRuleIds = (await chrome.declarativeNetRequest.getDynamicRules()).map(rule => rule.id);

    await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds,
        addRules: domains.map(createRule)
    });
}

chrome.runtime.onInstalled.addListener(async () => {
    await syncRules(BLOCKED_DOMAINS);
});