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
// Dibuat pendek supaya artikel baru (atau judul yang diganti) cepat muncul.
// Hard refresh di browser tidak menembus cache CDN, jadi angka inilah yang
// menentukan berapa lama penulis harus menunggu. Dengan 60 detik, dev.to
// paling banyak dipanggil sekali per menit, masih jauh dari batasnya.
const CDN_TTL = 60
// Setelah TTL habis, satu pengunjung masih boleh menerima versi lama sambil
// CDN mengambil yang baru di belakang. Dulu seminggu, yang membuat pengunjung
// pertama setelah lama sepi bisa melihat daftar yang sudah sangat basi.
const CDN_STALE = 60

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

// Alamat artikel di situs diambil dari judulnya ("Motivasi Bisa Dilatih?"
// -> "motivasi-bisa-dilatih"), bukan dari slug dev.to. Slug dev.to dibuat
// sekali saat artikel pertama disimpan, jadi tidak ikut berubah kalau
// judulnya diganti, dan selalu berakhiran kode acak seperti "-4em1".
function slugify(title) {
    return String(title || '')
        .normalize('NFKD')
        .replace(/[̀-ͯ]/g, '') // buang tanda aksen: é -> e
        .toLowerCase()
        .replace(/&/g, ' dan ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 80)
        .replace(/-+$/, '')
}

// Memberi setiap artikel slug dari judulnya. Kalau dua artikel kebetulan
// berjudul sama, yang terbit lebih dulu mendapat slug polos dan yang
// berikutnya diberi akhiran -2, -3, dan seterusnya. Urutannya berdasarkan
// tanggal terbit supaya alamat artikel lama tidak bergeser saat ada artikel
// baru. Judul tanpa huruf atau angka sama sekali memakai slug dev.to.
function assignSlugs(articles) {
    const taken = new Set()
    const bySlug = new Map()
    const oldestFirst = [...articles].sort(
        (a, b) => new Date(a.published_at) - new Date(b.published_at)
    )
    for (const article of oldestFirst) {
        const base = slugify(article.title) || article.slug
        let slug = base
        for (let n = 2; taken.has(slug); n += 1) slug = `${base}-${n}`
        taken.add(slug)
        bySlug.set(article.id, slug)
    }
    return bySlug
}

function summary(article, slug) {
    return {
        id: article.id,
        slug,
        title: article.title,
        description: cleanDescription(article),
        cover: article.cover_image || null,
        publishedAt: article.published_at,
        readingTime: article.reading_time_minutes || null,
        tags: toTags(article),
    }
}

function detail(article, slug) {
    return {
        ...summary(article, slug),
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

        const slugs = assignSlugs(articles)

        if (!slug) {
            const list = articles
                .map((article) => summary(article, slugs.get(article.id)))
                .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
            return json({ articles: list }, 200, true)
        }

        // Slug dicocokkan dengan daftar milik sendiri dulu, baru isi lengkapnya
        // diambil lewat id. Dengan begitu /api/blog/<slug orang lain> tidak
        // bisa dipakai untuk menampilkan artikel milik akun lain.
        // Slug dev.to yang lama ("hallo-4em1") juga masih diterima, supaya
        // tautan yang sudah terlanjur dibagikan tidak mati; halamannya lalu
        // mengganti alamat di browser ke slug judul.
        const wanted = slug.toLowerCase()
        const hit =
            articles.find((article) => slugs.get(article.id) === wanted) ||
            articles.find((article) => article.slug === wanted)
        if (!hit) return json({ error: 'not_found' }, 404, false)

        const full = await devto(`/articles/${hit.id}`, key)
        return json({ article: detail(full, slugs.get(hit.id)) }, 200, true)
    } catch (err) {
        console.error(err)
        return json({ error: 'upstream' }, 502, false)
    }
}

export const config = {
    path: ['/api/blog', '/api/blog/:slug'],
}
