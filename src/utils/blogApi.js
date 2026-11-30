import { useEffect, useState } from 'react'

// Data blog datang dari Netlify Function (netlify/functions/blog.mjs), yang
// meneruskan artikel dev.to. Saat `npm start` biasa, fungsi itu tidak ikut
// jalan, jadi halaman blog akan menampilkan pesan gagal. Untuk mencobanya di
// lokal pakai `netlify dev`.
const ENDPOINT = '/api/blog'

// Cache di memori selama tab terbuka: pindah dari artikel kembali ke daftar
// tidak perlu menunggu request yang sama dua kali.
const cache = new Map()

async function load(path) {
    if (cache.has(path)) return cache.get(path)

    const request = fetch(path, { headers: { Accept: 'application/json' } })
        .then(async (res) => {
            // Tanpa fungsi (misalnya `npm start`), server mengembalikan
            // index.html dengan status 200. Cek tipe kontennya supaya itu
            // terbaca sebagai gagal, bukan error JSON yang membingungkan.
            const type = res.headers.get('content-type') || ''
            if (!type.includes('application/json')) {
                throw Object.assign(new Error('unavailable'), { status: 503 })
            }
            const body = await res.json()
            if (!res.ok) {
                throw Object.assign(new Error(body.error || 'failed'), {
                    status: res.status,
                })
            }
            // Artikel yang dibuka lewat alamat lama ikut disimpan di bawah
            // alamat resminya, supaya pengalihan di BlogPostPage tidak
            // memicu request kedua untuk artikel yang sama.
            const canonical = body.article?.slug
            if (canonical) {
                const canonicalPath = `${ENDPOINT}/${encodeURIComponent(canonical)}`
                if (canonicalPath !== path) {
                    cache.set(canonicalPath, Promise.resolve(body))
                }
            }
            return body
        })
        .catch((err) => {
            // Kegagalan tidak disimpan, supaya kunjungan berikutnya mencoba lagi.
            cache.delete(path)
            throw err
        })

    cache.set(path, request)
    return request
}

function useRemote(path, pickData) {
    const [state, setState] = useState({ status: 'loading', data: null })

    useEffect(() => {
        let alive = true
        setState({ status: 'loading', data: null })

        load(path)
            .then((body) => {
                if (alive) setState({ status: 'ready', data: pickData(body) })
            })
            .catch((err) => {
                if (!alive) return
                setState({
                    status: err.status === 404 ? 'missing' : 'error',
                    data: null,
                })
            })

        return () => {
            alive = false
        }
        // pickData selalu fungsi statis dari pemanggil di bawah.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [path])

    return state
}

export function useBlogList() {
    return useRemote(ENDPOINT, (body) => body.articles || [])
}

export function useBlogPost(slug) {
    return useRemote(
        `${ENDPOINT}/${encodeURIComponent(slug)}`,
        (body) => body.article
    )
}

// Tanggal mengikuti bahasa situs, bukan bahasa artikelnya.
export function formatDate(iso, lang) {
    if (!iso) return ''
    return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    }).format(new Date(iso))
}
