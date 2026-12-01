import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.name}>Awele Thomas Joshua Ikechukwu</span>
      <span className={styles.copy}>© All rights reserved.</span>
    </footer>
  )
}
