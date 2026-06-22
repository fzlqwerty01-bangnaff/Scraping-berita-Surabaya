const axios = require("axios");
const cheerio = require("cheerio");
const moment = require("moment");
const tribunnews = require("./tribunnews");

moment.locale('id');

const sources = [
    { id: 'suarasurabaya', name: 'Suara Surabaya', url: 'https://www.suarasurabaya.net/kelanakota/', type: 'generic' },
    { id: 'jawapos', name: 'Jawa Pos', url: 'https://www.jawapos.com/surabaya/', type: 'generic' },
    { id: 'surya', name: 'Surya', url: 'https://surabaya.tribunnews.com/', type: 'tribun', baseUrl: 'https://surabaya.tribunnews.com' },
    { id: 'harianbangsa', name: 'Harian Bangsa', url: 'https://www.bangsaeonline.com/', type: 'generic' },
    { id: 'radarsurabaya', name: 'Radar Surabaya', url: 'https://radarsurabaya.jawapos.com/', type: 'generic' },
    { id: 'memorandum', name: 'Memorandum', url: 'https://memorandum.co.id/', type: 'generic' },
    { id: 'pojokkiri', name: 'Pojok Kiri', url: 'https://pojokkiri.com/', type: 'generic' },
    { id: 'surabayapagi', name: 'Surabaya Pagi', url: 'https://surabayapagi.com/', type: 'generic' },
    { id: 'bhirawa', name: 'Bhirawa', url: 'https://www.bhirawa.co.id/', type: 'generic' },
    { id: 'dutamasyarakat', name: 'Duta Masyarakat', url: 'https://duta.co/', type: 'generic' },
    { id: 'hariandisway', name: 'Harian Disway', url: 'https://hariandisway.id/', type: 'generic' },
    { id: 'bangsaonline', name: 'Bangsaonline', url: 'https://bangsaonline.com/', type: 'generic' },
    { id: 'beritajatim', name: 'Beritajatim', url: 'https://beritajatim.com/', type: 'generic' },
    { id: 'tribunjatim', name: 'Tribun Jatim', url: 'https://jatim.tribunnews.com/', type: 'tribun', baseUrl: 'https://jatim.tribunnews.com' },
    { id: 'tribunsurabaya', name: 'Tribun Surabaya', url: 'https://surabaya.tribunnews.com/', type: 'tribun', baseUrl: 'https://surabaya.tribunnews.com' },
    { id: 'detikjatim', name: 'DetikJatim', url: 'https://www.detik.com/jatim', type: 'generic' },
    { id: 'idntimesjatim', name: 'IDN Times Jatim', url: 'https://www.idntimes.com/jatim', type: 'generic' },
    { id: 'ngopibareng', name: 'Ngopibareng', url: 'https://www.ngopibareng.id/', type: 'generic' },
    { id: 'surabayanewsweek', name: 'Surabaya Newsweek', url: 'http://surabayanewsweek.com/', type: 'generic' },
    { id: 'mili', name: 'Mili.id', url: 'https://mili.id/', type: 'generic' },
    { id: 'nawacita', name: 'Nawacita', url: 'https://nawacita.co/', type: 'generic' },
    { id: 'surabayakini', name: 'Surabayakini', url: 'https://surabayakini.com/', type: 'generic' },
    { id: 'ayosurabaya', name: 'AyoSurabaya', url: 'https://www.ayosurabaya.com/', type: 'generic' },
    { id: 'surabayainsider', name: 'Surabaya Insider', url: 'https://surabayainsider.com/', type: 'generic' },
    { id: 'jatimnow', name: 'JatimNow', url: 'https://jatimnow.com/', type: 'generic' },
    { id: 'lenteratoday', name: 'Lenteratoday', url: 'https://lenteratoday.com/', type: 'generic' },
    { id: 'globalnews', name: 'Global News', url: 'http://global-news.co.id/', type: 'generic' },
    { id: 'lensaindonesia', name: 'Lensa Indonesia', url: 'https://www.lensaindonesia.com/', type: 'generic' },
    { id: 'jatimpos', name: 'Jatimpos', url: 'https://www.jatimpos.co/', type: 'generic' },
    { id: 'ketik', name: 'Ketik', url: 'https://ketik.co/', type: 'generic' },
    { id: 'jtv', name: 'JTV', url: 'https://www.jtv.co.id/', type: 'generic' },
    { id: 'antarajatim', name: 'Antara Jatim', url: 'https://jatim.antaranews.com/', type: 'generic' },
    { id: 'inewssurabaya', name: 'iNews Surabaya', url: 'https://surabaya.inews.id/', type: 'generic' },
];

const common_headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    'Accept-Language': 'id,en-US;q=0.7,en;q=0.3'
};

async function scrapeGeneric(url) {
    try {
        const response = await axios.get(url, { headers: common_headers, timeout: 10000 });
        const $ = cheerio.load(response.data);
        const result = [];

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
            '.entry-card',
            '.news-item'
        ];

        let foundItems = $();
        for (const sel of cardSelectors) {
            const items = $(sel);
            if (items.length > 3 && items.length < 200) {
                foundItems = items;
                break;
            }
        }

        if (foundItems.length === 0) {
            const headings = $('h2, h3, h4');
            if (headings.length > 5) {
                foundItems = headings;
            }
        }

        const parsedOrigin = new URL(url).origin;

        foundItems.each((i, el) => {
            let title = "";
            let link = "";
            let image_thumbnail = "";
            let time = "";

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

            title = title.replace(/\s+/g, ' ').trim();

            if (title.length < 15 || !link || link.startsWith('#') || link.includes('/category/') || link.includes('/tag/')) {
                return;
            }

            if (link.startsWith('/')) {
                link = parsedOrigin + link;
            } else if (!link.startsWith('http')) {
                link = parsedOrigin + '/' + link;
            }

            const imgEl = $(el).find('img').first();
            if (imgEl.length > 0) {
                image_thumbnail = imgEl.attr('data-src') || imgEl.attr('src') || imgEl.attr('data-lazy-src') || "";
                if (image_thumbnail && image_thumbnail.startsWith('/')) {
                    image_thumbnail = parsedOrigin + image_thumbnail;
                }
            }

            const timeEl = $(el).find('time, .date, .time, .post-date, .entry-date, .grey').first();
            if (timeEl.length > 0) {
                time = timeEl.text().trim() || timeEl.attr('datetime') || timeEl.attr('title') || "";
            }

            const slug = link.replace(parsedOrigin, "");

            if (!result.some(a => a.link === link)) {
                result.push({
                    title: title,
                    image_thumbnail: image_thumbnail,
                    image_full: image_thumbnail,
                    time: time || "-",
                    link: link,
                    slug: slug
                });
            }
        });

        return result;
    } catch (e) {
        console.error(`Generic scraping failed for ${url}:`, e.message);
        return { error: e.message };
    }
}

async function getNews(sourceId) {
    const source = sources.find(s => s.id === sourceId);
    if (!source) {
        return { error: "Sumber berita tidak ditemukan" };
    }

    if (source.type === 'tribun') {
        return tribunnews.getDataWithBaseUrl(source.baseUrl, "news");
    } else {
        return scrapeGeneric(source.url);
    }
}

module.exports = {
    getSources: () => sources,
    getNews: getNews
};
