// Jembatan antara situs dan API dev.to.
//
// Sumber daftarnya endpoint publik /articles?username=..., yang hanya berisi
// artikel yang sudah terbit, jadi draft tidak akan pernah bocor ke situs.
// Sebelumnya dipakai /articles/me/published dengan DEVTO_API_KEY, tapi
// endpoint itu mengembalikan daftar kosong padahal artikelnya sudah terbit,
// sementara endpoint publik langsung memuatnya. Key tidak lagi wajib; kalau
// DEVTO_API_KEY ada, tetap ikut dikirim.
//
// Lewat fungsi (bukan langsung dari browser) supaya respons bisa di-cache di
// CDN Netlify dan bentuk datanya diseragamkan di satu tempat.
//
//   GET /api/blog         -> daftar ringkas semua artikel yang sudah terbit
//   GET /api/blog/:slug   -> satu artikel lengkap dengan body_html
//
// Artikel baru muncul paling lambat sekitar CDN_TTL detik setelah
// diterbitkan, dan cache otomatis dibuang setiap kali situs di-deploy ulang.

const API = 'https://dev.to/api'
const USERNAME = process.env.DEVTO_USERNAME || 'noelsip'
const CDN_TTL = 300 // 5 menit
const CDN_STALE = 60 * 60 * 24 * 7 // boleh pakai versi lama seminggu kalau dev.to sedang down

// API v1 Forem meminta header Accept ini.
const ACCEPT = 'application/vnd.forem.api-v1+json'

// Di daftar artikel `tag_list` berupa array dan `tags` berupa string, di
// artikel tunggal kebalikannya. Diseragamkan di sini supaya frontend cukup
// mengenal satu bentuk.
function toTags(article) {
    const raw = Array.isArray(article.tag_list)
        ? article.tag_list
        : Array.isArray(article.tags)
        ? article.tags
        : String(article.tag_list || article.tags || '').split(',')
    return raw.map((tag) => String(tag).trim()).filter(Boolean)
}

// Artikel tanpa deskripsi diberi teks otomatis oleh dev.to ("A post by
// <nama>"). Itu tidak menambah apa-apa di daftar, jadi dikosongkan.
function cleanDescription(article) {
    const text = (article.description || '').trim()
    if (!text || /^A post by /.test(text)) return ''
    return text
}

function summary(article) {
    return {
        id: article.id,
        slug: article.slug,
        title: article.title,
        description: cleanDescription(article),
        cover: article.cover_image || null,
        publishedAt: article.published_at,
        readingTime: article.reading_time_minutes || null,
        tags: toTags(article),
        reactions: article.public_reactions_count ?? 0,
        comments: article.comments_count ?? 0,
        url: article.url,
    }
}

function detail(article) {
    return {
        ...summary(article),
        canonicalUrl: article.canonical_url || article.url,
        html: article.body_html || '',
    }
}

function json(body, status, cacheable) {
    const headers = {
        'Content-Type': 'application/json; charset=utf-8',
    }

    if (cacheable) {
        // Browser selalu bertanya ulang ke CDN, CDN yang menyimpan.
        headers['Cache-Control'] = 'public, max-age=0, must-revalidate'
        headers['Netlify-CDN-Cache-Control'] = `public, durable, s-maxage=${CDN_TTL}, stale-while-revalidate=${CDN_STALE}`
    } else {
        headers['Cache-Control'] = 'no-store'
    }

    return new Response(JSON.stringify(body), { status, headers })
}

async function devto(path, key) {
    const headers = { Accept: ACCEPT }
    if (key) headers['api-key'] = key
    const res = await fetch(`${API}${path}`, { headers })
    if (!res.ok) {
        const err = new Error(`dev.to ${path} -> ${res.status}`)
        err.status = res.status
        throw err
    }
    return res.json()
}

export default async function handler(req, context) {
    const key = process.env.DEVTO_API_KEY
    const slug = context?.params?.slug

    try {
        // 1000 adalah batas per_page di API dev.to. Untuk blog pribadi ini
        // praktis berarti "semua artikel" dalam satu panggilan.
        const articles = await devto(
            `/articles?username=${encodeURIComponent(USERNAME)}&per_page=1000`,
            key
        )

        if (!slug) {
            const list = articles
                .map(summary)
                .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
            return json({ articles: list }, 200, true)
        }

        // Slug dicocokkan dengan daftar milik sendiri dulu, baru isi lengkapnya
        // diambil lewat id. Dengan begitu /api/blog/<slug orang lain> tidak
        // bisa dipakai untuk menampilkan artikel milik akun lain.
        const hit = articles.find((article) => article.slug === slug)
        if (!hit) return json({ error: 'not_found' }, 404, false)

        const full = await devto(`/articles/${hit.id}`, key)
        return json({ article: detail(full) }, 200, true)
    } catch (err) {
        console.error(err)
        return json({ error: 'upstream' }, 502, false)
    }
}

export const config = {
    path: ['/api/blog', '/api/blog/:slug'],
}
