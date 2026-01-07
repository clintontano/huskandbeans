import React from 'react';
import styles from './Page.module.css';
import farmerImage from '../assets/images/5.jpg'; // Updated image

const Farmers: React.FC = () => {
    return (
        <div>
            <div className={styles.pageHeader}>
                <div className="container">
                    <h1 className={styles.pageTitle}>Our Farmers</h1>
                    <p className={styles.pageSubtitle}>
                        The heart of Husk & Beans. We partner directly with dedicated cocoa farmers to bring you the best.
                    </p>
                </div>
            </div>

            <section className={styles.section}>
                <div className="container">
                    <div className={styles.contentGrid}>
                        <div className={styles.imageBlock}>
                            <img src={farmerImage} alt="Farmer holding cocoa beans" />
                        </div>
                        <div className={styles.textBlock}>
                            <h2>Empowering Communities</h2>
                            <p>
                                Our partnership model goes beyond simple transactions. We provide training, resources, and fair pricing to ensure our farmers thrive.
                            </p>
                            <p>
                                By cutting out unnecessary middlemen, we ensure that a larger portion of the value remains within the farming communities, supporting education, healthcare, and infrastructure.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className={`${styles.section} ${styles.sectionAlt}`}>
                <div className="container">
                    <div className={styles.textBlock} style={{ textAlign: 'center' }}>
                        <h2>Sustainable Practices</h2>
                        <p>
                            We promote agroforestry and organic farming techniques that preserve the biodiversity of the Ghanaian landscape. Our farmers are stewards of the land, and we support them in maintaining healthy ecosystems for generations to come.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Farmers;
