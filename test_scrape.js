const axios = require('axios');
const cheerio = require('cheerio');

const common_headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    'Accept-Language': 'id,en-US;q=0.7,en;q=0.3'
};

async function scrapeGeneric(name, url) {
    try {
        const response = await axios.get(url, { headers: common_headers, timeout: 10000 });
        const $ = cheerio.load(response.data);
        const articles = [];

        // We try a list of common article card selectors
        const cardSelectors = [
            'article',
            '.post',
            '.type-post',
            '.media',
            '.item',
            'li.art-list',
            'div.latest-item',
            '.flex-caption',
            '.media-heading',
            '.is-title',
            '.card',
            '.entry-card'
        ];

        let foundItems = $();
        for (const sel of cardSelectors) {
            const items = $(sel);
            if (items.length > 5 && items.length < 200) {
                foundItems = items;
                // console.log(`[${name}] Matched card selector: "${sel}" (Found ${items.length} items)`);
                break;
            }
        }

        // If no container matched, let's look for any 'a' tags that contain titles
        if (foundItems.length === 0) {
            // Find all h2, h3, h4 elements that contain links
            const headings = $('h2, h3, h4');
            if (headings.length > 5) {
                foundItems = headings;
                // console.log(`[${name}] Falling back to headings: h2/h3/h4 (Found ${headings.length} items)`);
            }
        }

        foundItems.each((i, el) => {
            let title = "";
            let link = "";
            let image = "";
            let time = "";

            // 1. Extract title and link
            const titleEl = $(el).find('h1, h2, h3, h4, .entry-title, .post-title, .title, .media-heading, .is-title').first();
            const aTag = $(el).is('a') ? $(el) : $(el).find('a').first();

            if (titleEl.length > 0) {
                title = titleEl.text().trim();
                const nestedA = titleEl.find('a').first();
                link = nestedA.attr('href') || aTag.attr('href');
            } else if (aTag.length > 0) {
                title = aTag.text().trim();
                link = aTag.attr('href');
            } else {
                title = $(el).text().trim();
            }

            // Clean title
            title = title.replace(/\s+/g, ' ').trim();

            // Ignore very short titles or menu links
            if (title.length < 15 || !link || link.startsWith('#') || link.includes('/category/') || link.includes('/tag/')) {
                return;
            }

            // Ensure absolute link
            if (link.startsWith('/')) {
                try {
                    const parsedUrl = new URL(url);
                    link = parsedUrl.origin + link;
                } catch (e) {}
            }

            // 2. Extract image
            const imgEl = $(el).find('img').first();
            if (imgEl.length > 0) {
                image = imgEl.attr('data-src') || imgEl.attr('src') || imgEl.attr('data-lazy-src') || "";
            }

            // 3. Extract time
            const timeEl = $(el).find('time, .date, .time, .post-date, .entry-date, .grey').first();
            if (timeEl.length > 0) {
                time = timeEl.text().trim() || timeEl.attr('datetime') || timeEl.attr('title') || "";
            }

            // Prevent duplicate links
            if (!articles.some(a => a.link === link)) {
                articles.push({ title, link, image, time });
            }
        });

        console.log(`[${name}] Scrape SUCCESS! Found ${articles.length} articles.`);
        if (articles.length > 0) {
            console.log(`  Sample 1: "${articles[0].title}" (${articles[0].link})`);
        }
        return articles;
    } catch (e) {
        console.error(`[${name}] Scrape FAILED: ${e.message}`);
        return [];
    }
}

async function run() {
    console.log("Testing generic scraping for multiple Surabaya portals...");
    await scrapeGeneric("Suara Surabaya", "https://www.suarasurabaya.net/kelanakota/");
    await scrapeGeneric("Memorandum", "https://memorandum.co.id/");
    await scrapeGeneric("Berita Jatim", "https://beritajatim.com/");
    await scrapeGeneric("JatimNow", "https://jatimnow.com/");
    await scrapeGeneric("Ketik.co", "https://ketik.co/");
    await scrapeGeneric("Mili.id", "https://mili.id/");
    await scrapeGeneric("Ngopibareng", "https://www.ngopibareng.id/");
}

run();
