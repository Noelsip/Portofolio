import { useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet'
import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi'

import { Footer, Navbar } from '../../components'
import Wipe from '../../components/Motion/Wipe'
import { headerData } from '../../data/headerData'
import { useLang } from '../../i18n/LanguageContext'
import { formatDate, useBlogPost } from '../../utils/blogApi'
import './Blog.css'

/**
 * Satu artikel dev.to. Isinya `body_html` dari dev.to apa adanya, jadi gaya
 * di `.prose` (Blog.css) yang menyesuaikannya dengan tampilan situs.
 *
 * Versi aslinya tetap di dev.to: canonical diarahkan ke sana supaya mesin
 * pencari tidak menganggap halaman ini salinan, dan komentar tetap terkumpul
 * di satu tempat.
 */
function BlogPostPage() {
    const { slug } = useParams()
    const { t, lang } = useLang()
    const { status, data: article } = useBlogPost(slug)
    const bodyRef = useRef(null)

    // Tautan di dalam artikel selalu dibuka di tab baru: pembaca yang
    // mengeklik referensi tidak kehilangan posisinya di halaman ini.
    useEffect(() => {
        const body = bodyRef.current
        if (!body) return
        body.querySelectorAll('a[href]').forEach((a) => {
            const href = a.getAttribute('href') || ''
            if (href.startsWith('#')) return
            a.setAttribute('target', '_blank')
            a.setAttribute('rel', 'noreferrer')
        })
    }, [article])

    // index.html sudah punya <link rel="canonical"> statis yang tidak dikelola
    // Helmet, jadi menambah satu lagi lewat Helmet malah menghasilkan dua.
    // Tag yang ada diarahkan ke dev.to selama halaman ini terbuka, lalu
    // dikembalikan saat pembaca pindah halaman.
    useEffect(() => {
        const link = document.querySelector('link[rel="canonical"]')
        if (!link || !article?.canonicalUrl) return undefined
        const previous = link.getAttribute('href')
        link.setAttribute('href', article.canonicalUrl)
        return () => link.setAttribute('href', previous)
    }, [article])

    return (
        <div>
            <Helmet>
                <title>
                    {article ? article.title : 'Blog'} |{' '}
                    {headerData.shortName}
                </title>
                {article?.description && (
                    <meta name='description' content={article.description} />
                )}
            </Helmet>

            <Navbar />
            <main className='section blogPage'>
                <div className='shell'>
                    <Wipe as='div' className='blogPage__back'>
                        <Link to='/blog' className='blogPage__backLink'>
                            <FiArrowLeft aria-hidden='true' />
                            {t('blog.back')}
                        </Link>
                    </Wipe>

                    {status === 'loading' && (
                        <p className='blog__state' role='status'>
                            <span className='blog__pulse' aria-hidden='true' />
                            {t('blog.loadingPost')}
                        </p>
                    )}

                    {status === 'missing' && (
                        <p className='blog__state'>{t('blog.missing')}</p>
                    )}

                    {status === 'error' && (
                        <p className='blog__state' role='alert'>
                            {t('blog.error')}{' '}
                            <button
                                type='button'
                                className='blog__retry link-wipe'
                                onClick={() => window.location.reload()}
                            >
                                {t('blog.retry')}
                            </button>
                        </p>
                    )}

                    {status === 'ready' && article && (
                        <article className='post'>
                            <header className='post__head'>
                                <p className='post__meta'>
                                    <time dateTime={article.publishedAt}>
                                        {formatDate(article.publishedAt, lang)}
                                    </time>
                                    {article.readingTime && (
                                        <span>
                                            {article.readingTime}{' '}
                                            {t('blog.minRead')}
                                        </span>
                                    )}
                                </p>

                                <Wipe as='h1' className='post__title'>
                                    {article.title}
                                </Wipe>

                                {article.tags.length > 0 && (
                                    <p className='post__tags'>
                                        {article.tags.map((tag) => (
                                            <span key={tag}>#{tag}</span>
                                        ))}
                                    </p>
                                )}
                            </header>

                            {article.cover && (
                                <Wipe
                                    as='figure'
                                    className='post__cover'
                                    from='left'
                                    delay={0.1}
                                >
                                    <img src={article.cover} alt='' />
                                </Wipe>
                            )}

                            <div
                                ref={bodyRef}
                                className='prose'
                                // Sumbernya artikel milik sendiri yang sudah
                                // disanitasi dev.to sebelum dikirim.
                                dangerouslySetInnerHTML={{
                                    __html: article.html,
                                }}
                            />

                            <footer className='post__foot'>
                                <a
                                    href={article.url}
                                    target='_blank'
                                    rel='noreferrer'
                                    className='post__devLink'
                                >
                                    {t('blog.onDev')}
                                    <FiArrowUpRight aria-hidden='true' />
                                </a>
                                <span className='post__stats'>
                                    {article.reactions} {t('blog.reactions')}
                                    {' · '}
                                    {article.comments} {t('blog.comments')}
                                </span>
                            </footer>
                        </article>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default BlogPostPage
