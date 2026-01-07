import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

// Images
import heroBg from '../assets/images/1.jpg';
import farmImg from '../assets/images/2.jpg';
import productImg from '../assets/images/3.jpg';

const Home: React.FC = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroOverlay}></div>
                <img src={heroBg} alt="Cocoa Plantation" className={styles.heroImage} />
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>Re-imagining Global Cocoa Sourcing in Ghana</h1>
                    <Link to="/about" className={styles.ctaBtn}>
                        Discover Our Purpose
                    </Link>
                </div>
            </section>

            {/* At a Glance Section */}
            <section className={`${styles.section} ${styles.bgGray}`}>
                <div className={styles.container}>
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--color-text-main)' }}>Husk & Beans at a Glance</h2>
                        <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--color-text-muted)' }}>
                            We are a leading agribusiness partner, connecting Ghanaian farmers with global markets through sustainable and ethical trade.
                        </p>
                    </div>
                    <div className={styles.glanceGrid}>
                        <div className={styles.glanceItem}>
                            <h3>2,500+</h3>
                            <p>Farmers Partnered</p>
                        </div>
                        <div className={styles.glanceItem}>
                            <h3>100%</h3>
                            <p>Traceable Cocoa</p>
                        </div>
                        <div className={styles.glanceItem}>
                            <h3>Global</h3>
                            <p>Customer Network</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Split Block 1: Business */}
            <section className={styles.splitSection}>
                <img src={farmImg} alt="Farmers" className={styles.splitImage} />
                <div className={`${styles.splitContent} ${styles.splitBgWhite}`}>
                    <h2 className={styles.splitTitle}>Our Business</h2>
                    <p className={styles.splitText}>
                        We operate at the source, ensuring quality control from the very first harvest. Our direct-trade model empowers farmers and guarantees consistency for our buyers.
                    </p>
                    <Link to="/products" className={styles.darkLink}>
                        Explore Our Products
                    </Link>
                </div>
            </section>

            {/* Split Block 2: Sustainability */}
            <section className={styles.splitSection}>
                <div className={`${styles.splitContent} ${styles.splitBgGreen}`}>
                    <h2 className={styles.splitTitle}>Sustainability</h2>
                    <p className={`${styles.splitText} ${styles.textLight}`}>
                        We believe in growing responsibly. Our initiatives focus on reforestation, community education, and fair wages, ensuring a thriving future for cocoa.
                    </p>
                    <Link to="/farmers" className={styles.lightLink}>
                        Read Our Impact Stories
                    </Link>
                </div>
                <img src={productImg} alt="Sustainability" className={styles.splitImage} />
            </section>

            {/* Latest News / Contact Teaser */}
            <section className={styles.section}>
                <div className={styles.container} style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Partner With Us</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto 2rem', color: 'var(--color-text-muted)' }}>
                        Whether you are a buyer, investor, or partner, we invite you to join us in reshaping the future of agriculture.
                    </p>
                    <Link to="/contact" className={styles.ctaBtn}>
                        Contact Us
                    </Link>
                </div>
            </section>

        </div>
    );
};

export default Home;
