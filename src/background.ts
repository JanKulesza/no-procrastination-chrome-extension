import { redeemKey } from "./key-store.js";
import { addUnlock, getDomains, getUnlocks, saveUnlocks } from "./storage.js";

const UNLOCK_DURATION = 0.1 * 60 * 1000; // 1 minute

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

async function syncRules() {
    const domains = await getDomains();
    const unlocks = await getUnlocks();
    const now = Date.now();

    const active = Object.fromEntries(
        Object.entries(unlocks).filter(([, until]) => until > now)
    );
    await saveUnlocks(active);

    for (const [domain, until] of Object.entries(active)) {
        await chrome.alarms.create(`unlock-${domain}`, { when: until });
    }

    const blocked = domains
        .filter((domain) => !(domain in active))
        .map(createRule);

    await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds:
            (await chrome.declarativeNetRequest.getDynamicRules())
                .map(rule => rule.id),
        addRules: blocked
    });
}

async function unlock(domain: string, key: string): Promise<string | null> {
    if (!(await getDomains()).includes(domain))
        return null;

    const newKey = await redeemKey(key);
    if (!newKey)
        return null;

    await addUnlock(domain, Date.now() + UNLOCK_DURATION);
    await syncRules();
    return newKey;
}

async function reloadTabs(domain: string) {
    console.log(`Reloading tabs for domain: ${domain}`);
    const tabs = await chrome.tabs.query({ url: `*://*.${domain}/*` });
    for(const tab of tabs) {
        if(tab.id) {
            await chrome.tabs.reload(tab.id);
        }
    }
}

chrome.runtime.onInstalled.addListener(syncRules);
chrome.runtime.onStartup.addListener(syncRules);

chrome.alarms.onAlarm.addListener(async (alarm) => {
    await syncRules();
    await reloadTabs(alarm.name.replace("unlock-", ""));
    console.log(`Unlock for expired, reloading tabs.`);
});

chrome.storage.local.onChanged.addListener(async (changes) => {
    if (changes.domains) await syncRules();
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message.type !== "unlock") return;
    unlock(message.domain, message.key).then(sendResponse);
    return true;
});