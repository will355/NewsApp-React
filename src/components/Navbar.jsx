// src/components/Navbar.jsx
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import '../styles/Navbar.css';

function Navbar() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <header>
            <nav className="navbar">
                <h1 className="logo">📰 NewsApp</h1>
                <ul className="nav-links">
                    <li>
                        <Link to="/">Top Headlines</Link>
                    </li>
                    <li>
                        <Link to="/sources">Sources</Link>
                    </li>
                    <li>
                        <Link to="/favorites">Favorites</Link>
                    </li>
                    <li>
                        <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;
