import React from 'react';
import styles from './Page.module.css';
import productsImage from '../assets/images/3.jpg';

const Products: React.FC = () => {
    return (
        <div>
            <div className={styles.pageHeader}>
                <div className="container">
                    <h1 className={styles.pageTitle}>Our Products</h1>
                    <p className={styles.pageSubtitle}>
                        Premium quality cocoa beans sourced directly from the heart of Ghana's cocoa belt.
                    </p>
                </div>
            </div>

            <section className={styles.section}>
                <div className="container">
                    <div className={styles.contentGrid}>
                        <div className={styles.textBlock}>
                            <h2>Cocoa Beans</h2>
                            <p>
                                We supply high-grade raw cocoa beans that meet international export standards. Our beans are carefully fermented and dried to develop the rich, complex chocolate flavor that Ghana is famous for.
                            </p>
                            <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                                <li>Properly Fermented</li>
                                <li>Sun-dried</li>
                                <li>Hand-sorted for quality</li>
                                <li>Traceable to the farm level</li>
                            </ul>
                        </div>
                        <div className={styles.imageBlock}>
                            <img src={productsImage} alt="Dried Cocoa Beans" />
                        </div>
                    </div>
                </div>
            </section>

            <section className={`${styles.section} ${styles.sectionAlt}`}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2>Supply Capabilities</h2>
                    <p className={styles.pageSubtitle} style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                        We are equipped to handle large-volume orders for international export while maintaining the agility to serve specialized boutique chocolate makers.
                    </p>
                    <a href="/contact" className="btn btn-primary">Request a Quote</a>
                </div>
            </section>
        </div>
    );
};

export default Products;
