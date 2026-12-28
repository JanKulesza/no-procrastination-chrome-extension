export function normalizeDomain(domain: string): string | null {
    const formatted = domain.trim().toLowerCase();
    const hasProtocol = formatted.startsWith("https://") || formatted.startsWith("http://");

    try {
        const url = new URL(hasProtocol ? formatted : `https://${formatted}`);
        const hostname = url.hostname.replace(/^www\./, "");

        return hostname.includes(".") ? hostname : null;
    } catch (e) {
        return null;
    }
}