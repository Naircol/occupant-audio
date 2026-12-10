import React from "react";
import styles from "./about.module.css";

export default function About() {
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>About Occupant Audio</h2>
      <div className={styles.section}>
        <h3 className={styles.subHeading}>Mission</h3>
        <p className={styles.paragraph}>Eu laborum cillum nisi nostrud consectetur elit ipsum irure fugiat. Culpa cupidatat Lorem cillum cillum incididunt duis duis tempor voluptate est sit deserunt sit laborum. Adipisicing eu nostrud laboris ut nulla in ullamco consequat. Eu commodo esse mollit sunt et nulla ea reprehenderit adipisicing reprehenderit.</p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.subHeading}>Vision</h3>
        <p className={styles.paragraph}>Eu laborum cillum nisi nostrud consectetur elit ipsum irure fugiat. Culpa cupidatat Lorem cillum cillum incididunt duis duis tempor voluptate est sit deserunt sit laborum. Adipisicing eu nostrud laboris ut nulla in ullamco consequat. Eu commodo esse mollit sunt et nulla ea reprehenderit adipisicing reprehenderit.</p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.subHeading}>Values</h3>
        <p className={styles.paragraph}>Eu laborum cillum nisi nostrud consectetur elit ipsum irure fugiat. Culpa cupidatat Lorem cillum cillum incididunt duis duis tempor voluptate est sit deserunt sit laborum. Adipisicing eu nostrud laboris ut nulla in ullamco consequat. Eu commodo esse mollit sunt et nulla ea reprehenderit adipisicing reprehenderit.</p>
      </div>
      
    </div>
  );
}