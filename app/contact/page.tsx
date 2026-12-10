import React from "react";
import styles from "./contact.module.css";
import NewsletterSignUp from "../components/NewsletterSignUp/NewsletterSignUp";

export default function Contact() {
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Get in Touch!</h2>
      <p className={styles.paragraph}>We would love to hear from you! Whether you have questions, feedback, or just want to say hello, feel free to reach out through any of the methods below.</p>
      <div className={styles.section}>
        <h3 className={styles.subHeading}>Email</h3>
        <p className={styles.paragraph}>contact@occupantaudio.com</p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.subHeading}>Phone</h3>
        <p className={styles.paragraph}>+1 (123) 456-7890</p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.subHeading}>Address</h3>
        <p className={styles.paragraph}>123 Audio Lane, Music City, USA</p>
      </div>

      <NewsletterSignUp />
      
    </div>
  );
}