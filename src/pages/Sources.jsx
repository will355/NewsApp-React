
import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { fetchNews } from '../services/api';
import { FavoritesContext } from '../context/FavoritesContext';
import '../styles/Pages.css';
import '../styles/Filters.css';

function Sources() {
    const [sources, setSources] = useState([]);
    const [filteredSources, setFilteredSources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filter states
    const [selectedLanguage, setSelectedLanguage] = useState('all');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const { isFavorite, toggleFavorite } = useContext(FavoritesContext);

    useEffect(() => {
        async function loadSources() {
            try {
                const data = await fetchNews('/top-headlines/sources');
                setSources(data.sources || []);
                setFilteredSources(data.sources || []);
                setLoading(false);
            } catch (err) {
                setError('Failed to load sources. Please try again later.');
                setLoading(false);
            }
        }

        loadSources();
    }, []);


    useEffect(() => {
        let filtered = sources;


        if (selectedLanguage !== 'all') {
            filtered = filtered.filter(source => source.language === selectedLanguage);
        }


        if (selectedCategory !== 'all') {
            filtered = filtered.filter(source => source.category === selectedCategory);
        }

        setFilteredSources(filtered);
    }, [selectedLanguage, selectedCategory, sources]);


    const languages = ['all', ...new Set(sources.map(source => source.language))];


    const categories = ['all', ...new Set(sources.map(source => source.category))];


    const clearFilters = () => {
        setSelectedLanguage('all');
        setSelectedCategory('all');
    };

    if (loading) {
        return (
            <div className="container">
                <div className="loading">Loading sources...</div>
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
                <h2>News Sources</h2>
                <p>Browse articles from your favorite news outlets</p>
            </section>

            {/* Filters Section */}
            <div className="filters-container">
                <div className="filters">
                    <div className="filter-group">
                        <label htmlFor="language-filter">🌍 Language:</label>
                        <select
                            id="language-filter"
                            value={selectedLanguage}
                            onChange={(e) => setSelectedLanguage(e.target.value)}
                            className="filter-select"
                        >
                            <option value="all">All Languages</option>
                            {languages.filter(lang => lang !== 'all').map(lang => (
                                <option key={lang} value={lang}>
                                    {lang.toUpperCase()}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-group">
                        <label htmlFor="category-filter">📁 Category:</label>
                        <select
                            id="category-filter"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="filter-select"
                        >
                            <option value="all">All Categories</option>
                            {categories.filter(cat => cat !== 'all').map(cat => (
                                <option key={cat} value={cat}>
                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>

                    {(selectedLanguage !== 'all' || selectedCategory !== 'all') && (
                        <button onClick={clearFilters} className="clear-filters-btn">
                            Clear Filters
                        </button>
                    )}
                </div>

                <div className="results-count">
                    Showing {filteredSources.length} of {sources.length} sources
                </div>
            </div>

            {/* Sources Grid */}
            {filteredSources.length === 0 ? (
                <div className="no-results">
                    <p>No sources found with the selected filters.</p>
                    <button onClick={clearFilters} className="clear-filters-btn">
                        Clear Filters
                    </button>
                </div>
            ) : (
                <div className="sources-grid">
                    {filteredSources.map((source) => (
                        <div key={source.id} className="source-card" style={{ position: 'relative' }}>
                            <button
                                onClick={() => toggleFavorite(source)}
                                className="favorite-btn"
                                aria-label={isFavorite(source.id) ? 'Remove from favorites' : 'Add to favorites'}
                            >
                                {isFavorite(source.id) ? '⭐' : '☆'}
                            </button>

                            <Link
                                to={`/source-news?source=${source.id}&name=${encodeURIComponent(source.name)}`}
                                style={{ textDecoration: 'none', color: 'inherit' }}
                            >
                                <h3>{source.name}</h3>
                                <span className="category">{source.category}</span>
                                <p className="description">{source.description}</p>
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Sources;
