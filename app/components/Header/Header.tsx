import React from "react";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <h1>OCCUPANT AUDIO</h1>
      <h2>Sound Design / Audio Tools</h2>
    </header>
  );
}