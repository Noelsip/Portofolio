// Jembatan antara situs dan API dev.to.
//
// Kenapa lewat fungsi, bukan langsung dari browser: DEVTO_API_KEY harus tetap
// di server. Dengan key itu kita memakai /articles/me/published, jadi yang
// tampil pasti artikel milik pemilik key dan pasti sudah terbit (draft tidak
// akan pernah bocor ke situs), tanpa perlu menulis username di kode.
//
//   GET /api/blog         -> daftar ringkas semua artikel yang sudah terbit
//   GET /api/blog/:slug   -> satu artikel lengkap dengan body_html
//
// Respons di-cache di CDN Netlify, jadi dev.to tidak dipanggil di setiap
// kunjungan. Artikel baru muncul paling lambat sekitar CDN_TTL detik setelah
// diterbitkan, dan cache otomatis dibuang setiap kali situs di-deploy ulang.

const API = 'https://dev.to/api'
const CDN_TTL = 600 // 10 menit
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

function summary(article) {
    return {
        id: article.id,
        slug: article.slug,
        title: article.title,
        description: article.description || '',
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
    const res = await fetch(`${API}${path}`, {
        headers: { Accept: ACCEPT, 'api-key': key },
    })
    if (!res.ok) {
        const err = new Error(`dev.to ${path} -> ${res.status}`)
        err.status = res.status
        throw err
    }
    return res.json()
}

export default async function handler(req, context) {
    const key = process.env.DEVTO_API_KEY
    if (!key) {
        console.error('DEVTO_API_KEY belum diset di environment Netlify')
        return json({ error: 'not_configured' }, 500, false)
    }

    const slug = context?.params?.slug

    try {
        // 1000 adalah batas per_page di API dev.to. Untuk blog pribadi ini
        // praktis berarti "semua artikel" dalam satu panggilan.
        const articles = await devto('/articles/me/published?per_page=1000', key)

        if (!slug) {
            const list = articles
                .map(summary)
                .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
            return json({ articles: list }, 200, true)
        }

        // Slug dicocokkan dengan daftar milik sendiri dulu, baru isi lengkapnya
        // diambil lewat id. Dengan begitu /api/blog/<slug orang lain> tidak
        // bisa dipakai untuk menampilkan artikel yang bukan milik pemilik key.
        const hit = articles.find((article) => article.slug === slug)
        if (!hit) return json({ error: 'not_found' }, 404, false)

        const full = await devto(`/articles/${hit.id}`, key)
        return json({ article: detail(full) }, 200, true)
    } catch (err) {
        console.error(err)
        const status = err.status === 401 ? 500 : 502
        return json({ error: 'upstream' }, status, false)
    }
}

export const config = {
    path: ['/api/blog', '/api/blog/:slug'],
}
