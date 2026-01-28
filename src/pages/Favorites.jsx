
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';
import '../styles/Pages.css';

function Favorites() {
    const { favorites, toggleFavorite } = useContext(FavoritesContext);

    if (favorites.length === 0) {
        return (
            <div className="container">
                <section className="hero">
                    <h2>⭐ Favorite Sources</h2>
                    <p>You haven't added any favorites yet</p>
                </section>

                <div style={{ textAlign: 'center', padding: '2rem' }}>
                    <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
                        Visit the Sources page to add your favorite news outlets!
                    </p>
                    <Link to="/sources" style={{
                        display: 'inline-block',
                        padding: '0.8rem 1.5rem',
                        backgroundColor: 'var(--accent-color)',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '5px',
                        fontWeight: '500'
                    }}>
                        Browse Sources
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <section className="hero">
                <h2>⭐ Favorite Sources</h2>
                <p>Your saved news outlets ({favorites.length})</p>
            </section>

            <div className="sources-grid">
                {favorites.map((source) => (
                    <div key={source.id} className="source-card" style={{ position: 'relative' }}>
                        <button
                            onClick={() => toggleFavorite(source)}
                            className="favorite-btn"
                            aria-label="Remove from favorites"
                        >
                            ⭐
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
        </div>
    );
}

export default Favorites;
