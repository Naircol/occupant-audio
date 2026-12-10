import styles from './NewsletterSignUp.module.css';
import React from 'react';

export default function NewsletterSignUp() {
  return (
    <div className={styles.newsletterSignUp}>
      <h3>Like free stuff?</h3>
      <p className={styles.description}>Subscribe to the newsletter for the latest updates and freebies!</p>
      <form>
        <input className={styles.input} type="email" placeholder="Enter your email" />
        <button className={styles.button} type="submit">Subscribe</button>
      </form>
    </div>
  );
}