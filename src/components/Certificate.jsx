import styles from './Certificate.module.css'

const COMPLETED_CERTIFICATES = [
  {
    id: 'ibm-foundations-of-it-systems-administration',
    title: 'Foundations of IT Systems Administration',
    issuer: 'IBM · Coursera',
    date: 'Dec 18, 2026',
    credentialId: 'QQ8UF3HAMGJH',
    image: '/certificates/ibm-foundations-of-it-systems-administration.jpg',
    document: '/certificates/ibm-foundations-of-it-systems-administration.pdf',
    verification: 'https://coursera.org/verify/QQ8UF3HAMGJH',
  },
  {
    id: 'meta-front-end',
    title: 'Introduction to Front-End Development',
    issuer: 'Meta · Coursera',
    date: 'Oct 9, 2026',
    credentialId: '9D7MZOXKHJWW',
    image: '/certificates/meta-introduction-to-front-end-development.webp',
    document: '/certificates/meta-introduction-to-front-end-development.pdf',
    verification: 'https://coursera.org/verify/9D7MZOXKHJWW',
  },
  {
    id: 'ibm-introduction-to-artificial-intelligence',
    title: 'Introduction to Artificial Intelligence (AI)',
    issuer: 'IBM · Coursera',
    date: 'Oct 30, 2026',
    credentialId: 'TNA3WN6IECOF',
    image: '/certificates/ibm-introduction-to-artificial-intelligence.jpg',
    document: '/certificates/ibm-introduction-to-artificial-intelligence.pdf',
    verification: 'https://coursera.org/verify/TNA3WN6IECOF',
  },
  {
    id: 'google-foundations-of-project-management',
    title: 'Foundations of Project Management',
    issuer: 'Google · Coursera',
    date: 'Nov 29, 2026',
    credentialId: 'YTMHQN279BB4',
    image: '/certificates/google-foundations-of-project-management.jpg',
    document: '/certificates/google-foundations-of-project-management.pdf',
    verification: 'https://coursera.org/verify/YTMHQN279BB4',
  },
]

export default function Certificate() {
  return (
    <section id="certificate" className={`section ${styles.section}`}>
      <p className="section-label">Certificates</p>

      <div className={styles.header}>
        <div className={styles.headerText}>
          <h2 className={styles.headline}>Learning,<br /><em>put to work.</em></h2>
          <p className={styles.intro}>
            Verified credentials supporting my work across software and product development.
          </p>
        </div>
      </div>

      {/* ─── Completed certificates ─── */}
      <div className={styles.completedSection}>
        <div className={styles.sectionSubhead}>
          <span className={styles.statusPillVerified}>Verified</span>
          <h3>Completed Credentials</h3>
        </div>

        <div className={styles.completedGrid}>
          {COMPLETED_CERTIFICATES.map((cert) => (
            <article key={cert.id} className={styles.card}>
              <a
                className={styles.certificatePreview}
                href={cert.document}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${cert.title} certificate PDF`}
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate issued by ${cert.issuer}`}
                  loading="lazy"
                />
                <span className={styles.openLabel}>View PDF <span aria-hidden="true">↗</span></span>
              </a>

              <div className={styles.details}>
                <div>
                  <p className={styles.issuer}>{cert.issuer}</p>
                  <h4>{cert.title}</h4>
                </div>

                <dl className={styles.metadata}>
                  <div><dt>Issued</dt><dd>{cert.date}</dd></div>
                  <div><dt>Credential ID</dt><dd>{cert.credentialId}</dd></div>
                </dl>

                <a
                  className={styles.verifyLink}
                  href={cert.verification}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify credential <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

    </section>
  )
}
