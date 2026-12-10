import React from "react";
import styles from "./mailingList.module.css";

export default function MailingListPage() {
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Join our Mailing List</h2>
      <p className={styles.text}>
        Stay updated with the latest news and exclusive offers and exclusive freebies from Occupant Audio.
      </p>
      <form className={styles.form}>
        <input
          type="email"
          placeholder="Enter your email"
          className={styles.input}
        />
        <button type="submit" className={styles.button}>
          Subscribe
        </button>
      </form>
    </div>
  );
}