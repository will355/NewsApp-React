
import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { fetchNews } from '../services/api';
import '../styles/Pages.css';

function SourceNews() {
    const [searchParams] = useSearchParams();
    const sourceId = searchParams.get('source');
    const sourceName = searchParams.get('name');

    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!sourceId) {
            setError('No source specified. Please select a source from the sources page.');
            setLoading(false);
            return;
        }

        async function loadSourceNews() {
            try {
                const data = await fetchNews(`/top-headlines?sources=${sourceId}`);
                setArticles(data.articles || []);
                setLoading(false);
            } catch (err) {
                setError('Failed to load articles. Please try again later.');
                setLoading(false);
            }
        }

        loadSourceNews();
    }, [sourceId]);

    if (loading) {
        return (
            <div className="container">
                <div className="loading">Loading articles...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <div className="error">{error}</div>
            </div>
        );
    }

    return (
        <div className="container">
            <section className="hero">
                <Link to="/sources" className="back-link">← Back to Sources</Link>
                <h2>{sourceName || 'Source Articles'}</h2>
                <p>Latest articles from {sourceName || 'this source'}</p>
            </section>

            <div className="news-grid">
                {articles.length === 0 ? (
                    <p>No articles found for this source.</p>
                ) : (
                    articles.map((article, index) => (
                        <div key={index} className="news-card">
                            <img
                                src={article.urlToImage || 'https://via.placeholder.com/400x200?text=No+Image'}
                                alt={article.title}
                                onError={(e) => e.target.src = 'https://via.placeholder.com/400x200?text=No+Image'}
                            />
                            <div className="news-card-content">
                                <div className="source">{article.source.name}</div>
                                <h3>{article.title}</h3>
                                <p className="description">
                                    {article.description || 'No description available.'}
                                </p>
                                <div className="meta">
                                    <span>{article.author || 'Unknown'}</span>
                                    <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                                </div>
                                <a href={article.url} target="_blank" rel="noopener noreferrer">
                                    Read More →
                                </a>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default SourceNews;
