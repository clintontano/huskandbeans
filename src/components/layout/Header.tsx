import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className={styles.header}>
            <div className={styles.headerContainer}>
                <div className={styles.logo}>
                    <Link to="/">
                        Husk & Beans
                    </Link>
                </div>

                <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
                    <ul className={styles.navList}>
                        <li><Link to="/" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Home</Link></li>
                        <li><Link to="/about" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>About Us</Link></li>
                        <li><Link to="/farmers" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Our Farmers</Link></li>
                        <li><Link to="/products" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Products</Link></li>
                        <li><Link to="/contact" className={`${styles.navLink} ${styles.ctaLink}`} onClick={() => setIsMenuOpen(false)}>Contact Us</Link></li>
                    </ul>
                </nav>

                <button className={styles.hamburger} onClick={toggleMenu} aria-label="Toggle menu">
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                </button>
            </div>
        </header>
    );
};

export default Header;
