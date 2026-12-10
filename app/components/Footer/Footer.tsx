import React from "react";
import styles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>© 2024 Occupant Audio. All rights reserved.</p>
      <Link href="/mailing-list" className={styles.freeStuff}>
        Free Stuff!
      </Link>
    </footer>
  );
}