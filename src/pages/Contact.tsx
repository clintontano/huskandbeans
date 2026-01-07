import React from 'react';
import styles from './Page.module.css';

const Contact: React.FC = () => {
    return (
        <div>
            <div className={styles.pageHeader}>
                <div className="container">
                    <h1 className={styles.pageTitle}>Contact Us</h1>
                    <p className={styles.pageSubtitle}>
                        Interested in partnering with Husk & Beans? We'd love to hear from you.
                    </p>
                </div>
            </div>

            <section className={styles.section}>
                <div className="container">
                    <div className={styles.contentGrid} style={{ alignItems: 'flex-start' }}>

                        {/* Contact Info */}
                        <div className={styles.textBlock}>
                            <h2>Get in Touch</h2>
                            <p>
                                Whether you are a buyer looking for premium cocoa or an investor interested in sustainable agribusiness, our team is ready to connect.
                            </p>

                            <div style={{ marginTop: '2rem' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Headquarters</h3>
                                <p>Box KA 9548</p>
                                <p>Airport, Accra - Ghana</p>
                            </div>

                            <div style={{ marginTop: '2rem' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Email Us</h3>
                                <p>info@huskandbeans.com</p>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div style={{ background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: 'var(--shadow-md)' }}>
                            <h3 style={{ marginBottom: '1.5rem', color: 'var(--color-primary)' }}>Send us a Message</h3>
                            <form>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Name</label>
                                    <input type="text" style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px' }} placeholder="Your Name" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
                                    <input type="email" style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px' }} placeholder="your@email.com" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Subject</label>
                                    <select style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px', background: 'white' }}>
                                        <option>General Inquiry</option>
                                        <option>Partnership</option>
                                        <option>Product Order</option>
                                    </select>
                                </div>
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message</label>
                                    <textarea rows={5} style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', borderRadius: '4px' }} placeholder="How can we help you?"></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary" style={{ width: '100%', border: 'none' }}>Send Message</button>
                            </form>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
