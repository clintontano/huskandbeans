import React from 'react';
import styles from './Page.module.css';
import aboutImage from '../assets/images/4.jpg'; // Updated image

const About: React.FC = () => {
    return (
        <div>
            <div className={styles.pageHeader}>
                <div className="container">
                    <h1 className={styles.pageTitle}>About Husk & Beans</h1>
                    <p className={styles.pageSubtitle}>
                        We are an agribusiness company dedicated to sourcing the finest cocoa while empowering Ghanaian farming communities.
                    </p>
                </div>
            </div>

            <section className={styles.section}>
                <div className="container">
                    <div className={styles.contentGrid}>
                        <div className={styles.textBlock}>
                            <h2>Our Mission</h2>
                            <p>
                                To redefine the cocoa supply chain by prioritizing transparency, sustainability, and quality. We bridge the gap between hard-working Ghanaian farmers and conscientious global buyers.
                            </p>
                            <p>
                                We believe that ethical business practices yield the best results for everyone involved—from the soil to the shelf.
                            </p>
                        </div>
                        <div className={styles.imageBlock}>
                            <img src={aboutImage} alt="Cocoa Farm" />
                        </div>
                    </div>
                </div>
            </section>

            <section className={`${styles.section} ${styles.sectionAlt}`}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <h2>Our Vision</h2>
                    <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>
                        To be the most trusted partner in the West African agricultural sector, known for our unwavering commitment to quality and the prosperity of our farmers.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default About;
