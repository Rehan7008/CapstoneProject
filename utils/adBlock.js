
const BLOCKED_DOMAINS = [
    'doubleclick.net',
    'googlesyndication.com',
    'google-analytics.com',
    'facebook.net',
    'adsystem.com',
];

async function blockAds(page) {
    await page.route('**/*', (route) => {
        const url = route.request().url();
        if (BLOCKED_DOMAINS.some((domain) => url.includes(domain))) {
            return route.abort();
        }
        return route.continue();
    });
}

module.exports = { blockAds };