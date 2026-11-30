import { Helmet } from 'react-helmet'
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'

import { Footer, Navbar } from '../../components'
import ScrambleText from '../../components/Motion/ScrambleText'
import Wipe from '../../components/Motion/Wipe'
import Rise from '../../components/Motion/Rise'
import { headerData } from '../../data/headerData'
import { useLang } from '../../i18n/LanguageContext'
import { formatDate, useBlogList } from '../../utils/blogApi'
import './Blog.css'

/**
 * Daftar artikel dari dev.to. Ditulis sebagai indeks baris, bukan grid
 * kartu: yang dicari pembaca blog adalah judul dan tanggal, dan gambar sampul
 * dev.to ukurannya tidak seragam sehingga grid kartunya akan terlihat acak.
 */
function BlogPage() {
    const { t, lang } = useLang()
    const { status, data: articles } = useBlogList()

    return (
        <div className='blogFrame'>
            <Helmet>
                <title>
                    Blog | {headerData.shortName}
                </title>
                <meta name='description' content={t('blog.lede')} />
            </Helmet>

            <Navbar />
            <main className='section blogPage'>
                <div className='shell'>
                    <Wipe as='div' className='blogPage__back'>
                        <Link to='/' className='blogPage__backLink'>
                            <FiArrowLeft aria-hidden='true' />
                            {t('blog.backHome')}
                        </Link>
                    </Wipe>

                    <div className='section-head'>
                        <ScrambleText
                            as='h1'
                            text={t('blog.title')}
                            className='section-head__title'
                        />
                        {status === 'ready' && articles.length > 0 && (
                            <Wipe
                                as='span'
                                className='section-head__note'
                                delay={0.15}
                            >
                                {articles.length}{' '}
                                {t(
                                    articles.length === 1
                                        ? 'blog.countOne'
                                        : 'blog.count'
                                )}
                            </Wipe>
                        )}
                    </div>

                    <Wipe as='p' className='blog__lede'>
                        {t('blog.lede')}
                    </Wipe>

                    {status === 'loading' && (
                        <p className='blog__state' role='status'>
                            <span className='blog__pulse' aria-hidden='true' />
                            {t('blog.loading')}
                        </p>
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

                    {status === 'ready' && articles.length === 0 && (
                        <p className='blog__state'>{t('blog.empty')}</p>
                    )}

                    {status === 'ready' && articles.length > 0 && (
                        <ol className='blog__list'>
                            {articles.map((article, i) => (
                                <Rise
                                    as='li'
                                    key={article.id}
                                    delay={Math.min(i, 4) * 0.05}
                                >
                                    <Link
                                        to={`/blog/${article.slug}`}
                                        className='blogRow'
                                    >
                                        <span className='blogRow__date'>
                                            {formatDate(
                                                article.publishedAt,
                                                lang
                                            )}
                                        </span>

                                        <span className='blogRow__main'>
                                            <span className='blogRow__title'>
                                                {article.title}
                                            </span>
                                            {article.description && (
                                                <span className='blogRow__desc'>
                                                    {article.description}
                                                </span>
                                            )}
                                            {article.tags.length > 0 && (
                                                <span className='blogRow__tags'>
                                                    {article.tags.map((tag) => (
                                                        <span key={tag}>
                                                            #{tag}
                                                        </span>
                                                    ))}
                                                </span>
                                            )}
                                        </span>

                                        <span className='blogRow__meta'>
                                            {article.readingTime && (
                                                <span>
                                                    {article.readingTime}{' '}
                                                    {t('blog.minRead')}
                                                </span>
                                            )}
                                            <FiArrowRight
                                                className='blogRow__arrow'
                                                aria-hidden='true'
                                            />
                                        </span>
                                    </Link>
                                </Rise>
                            ))}
                        </ol>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default BlogPage
