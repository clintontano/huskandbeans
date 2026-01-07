import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContainer}`}>
                <div className={styles.column}>
                    <h3>Husk & Beans</h3>
                    <p>
                        Your trusted partner in sustainable cocoa sourcing in Ghana.
                        Bridging the gap between ethical farmers and global markets.
                    </p>
                </div>

                <div className={styles.column}>
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/about">About Us</a></li>
                        <li><a href="/farmers">Our Farmers</a></li>
                        <li><a href="/products">Products</a></li>
                    </ul>
                </div>

                <div className={styles.column}>
                    <h4>Contact</h4>
                    <p>Box KA 9548</p>
                    <p>Airport, Accra - Ghana</p>
                    <p>Email: info@huskandbeans.com</p>
                </div>
            </div>
            <div className={styles.copyright}>
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Husk & Beans. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
