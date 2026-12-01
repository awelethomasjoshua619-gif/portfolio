import styles from './Services.module.css'

const SERVICES = [
  { number: '01', title: 'Full-stack applications', copy: 'Responsive React clients integrated with typed APIs, authentication, and relational databases.' },
  { number: '02', title: 'Commerce systems', copy: 'Product catalogues, customer accounts, cart and checkout flows, payment integrations, inventory, and order management.' },
  { number: '03', title: 'Administration platforms', copy: 'Role-based interfaces for managing products, stock, customers, campaigns, and order workflows.' },
  { number: '04', title: 'AI-powered applications', copy: 'AI features and tool-driven workflows integrated into useful web products.' },
  { number: '05', title: 'Android & iOS apps', copy: 'Cross-platform mobile applications designed for focused, device-first user journeys.' },
]

export default function Services() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="services-title">
      <p className="section-label">Capabilities</p>
      <div className={styles.headingRow}>
        <h2 id="services-title" className={styles.heading}>Full-stack application development</h2>
      </div>
      <div className={styles.grid}>
        {SERVICES.map((service) => (
          <details className={styles.card} key={service.number}>
            <summary>
              <span className={styles.number}>{service.number}</span>
              <span className={styles.title}>{service.title}</span>
              <span className={styles.toggle} aria-hidden="true">+</span>
            </summary>
            <p>{service.copy}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
