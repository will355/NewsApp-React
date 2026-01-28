
import { useState, useEffect } from 'react';
import { fetchNews } from '../services/api';
import '../styles/Pages.css';

function TopHeadlines() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadHeadlines() {
            try {
                const data = await fetchNews('/top-headlines?country=us');
                setArticles(data.articles || []);
                setLoading(false);
            } catch (err) {
                setError('Failed to load news. Please try again later.');
                setLoading(false);
            }
        }

        loadHeadlines();
    }, []);

    if (loading) {
        return (
            <div className="container">
                <div className="loading">Loading news...</div>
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
                <h2>Top US Headlines</h2>
                <p>Stay updated with the latest news from across the United States</p>
            </section>

            <div className="news-grid">
                {articles.map((article, index) => (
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
                ))}
            </div>
        </div>
    );
}

export default TopHeadlines;
