"use client"
import Link from 'next/link';
import React, { useState, FormEvent } from 'react';
import styles from './Footer.module.css';

type StatusState = 'idle' | 'submitting' | 'success' | 'error';

export default function Footer() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<StatusState>('idle');
    const [feedback, setFeedback] = useState('');

    const isValidEmail = (value: string) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmed = email.trim().toLowerCase();

        if (!trimmed) {
            setStatus('error');
            setFeedback('Enter an email address to join.');
            return;
        }

        if (!isValidEmail(trimmed)) {
            setStatus('error');
            setFeedback('Enter a valid email address.');
            return;
        }

        setStatus('submitting');
        setFeedback('');

        try {
            const res = await fetch('/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: trimmed }),
            });

            if (!res.ok) {
                throw new Error('Request failed');
            }

            setStatus('success');
            setFeedback("You're on the list for Syndicate drops.");
            setEmail('');
        } catch {
            setStatus('error');
            setFeedback('Could not subscribe right now. Try again.');
        }
    };

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>

                <section className={styles.newsletterSection} aria-labelledby="syndicate-heading">
                    <h2 id="syndicate-heading" className={styles.newsletterHeading}>
                        Join The Syndicate
                    </h2>
                    <p className={styles.newsletterSubtext}>
                        Get first access to limited lens drops, field guides, and exclusive member pricing.
                    </p>

                    <form onSubmit={handleSubmit} noValidate className={styles.newsletterForm}>
                        <label htmlFor="syndicate-email" className={styles.srOnly}>
                            Email address
                        </label>
                        <input
                            id="syndicate-email"
                            type="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (status !== 'idle') {
                                    setStatus('idle');
                                    setFeedback('');
                                }
                            }}
                            placeholder="Enter Email Address"
                            autoComplete="email"
                            aria-invalid={status === 'error'}
                            aria-describedby="syndicate-feedback"
                            className={styles.newsletterInput}
                            disabled={status === 'submitting'}
                        />
                        <button
                            type="submit"
                            className={styles.newsletterBtn}
                            disabled={status === 'submitting'}
                        >
                            {status === 'submitting' ? 'JOINING...' : 'JOIN'}
                        </button>
                    </form>

                    {feedback && (
                        <p
                            id="syndicate-feedback"
                            role={status === 'error' ? 'alert' : 'status'}
                            className={`${styles.feedback} ${
                                status === 'error' ? styles.feedbackError : styles.feedbackSuccess
                            }`}
                        >
                            {feedback}
                        </p>
                    )}
                </section>

                <div className={styles.linksGrid}>
                    <div className={styles.column}>
                        <h3 className={styles.columnTitle}>SHOP</h3>
                        <ul className={styles.columnList}>
                            <li><Link href="/catalogue?category=cameras">Cameras</Link></li>
                            <li><Link href="/catalogue?category=lighting">Lighting</Link></li>
                            <li><Link href="/catalogue?category=lenses">Lenses & Optics</Link></li>
                            <li><Link href="/catalogue?category=accessories">Accessories</Link></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h3 className={styles.columnTitle}>SUPPORT</h3>
                        <ul className={styles.columnList}>
                            <li><Link href="/order-tracking">Order Tracking</Link></li>
                            <li><Link href="/shipping">Shipping/Delivery</Link></li>
                            <li><Link href="/warranty">Warranty/Returns</Link></li>
                            <li><Link href="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h3 className={styles.columnTitle}>COMPANY</h3>
                        <ul className={styles.columnList}>
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/journal">Editorial Journal</Link></li>
                            <li><Link href="/sustainability">Sustainability</Link></li>
                            <li><Link href="/careers">Careers</Link></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h3 className={styles.columnTitle}>SOCIALS</h3>
                        <ul className={styles.columnList}>
                            <li><Link href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</Link></li>
                            <li><Link href="https://youtube.com" target="_blank" rel="noopener noreferrer">YouTube</Link></li>
                            <li><Link href="https://twitter.com" target="_blank" rel="noopener noreferrer">X / Twitter</Link></li>
                            <li><Link href="https://tiktok.com" target="_blank" rel="noopener noreferrer">TikTok</Link></li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottomBar}>
                    <div className={styles.copyright}>
                        <span>&copy; 2026</span>
                        <img src="/logo.svg" alt="LUX IPSUM" className={styles.bottomLogo} />
                        <span>All Rights Reserved.</span>
                    </div>
                    <div className={styles.legalLinks}>
                        <Link href="/privacy">Privacy Policy</Link>
                        <Link href="/terms">Terms of Service</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
}