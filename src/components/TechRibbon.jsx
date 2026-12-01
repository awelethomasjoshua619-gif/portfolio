import { SKILLS } from '../data'
import TechIcon from './TechIcons'
import styles from './TechRibbon.module.css'

export default function TechRibbon() {
  return (
    <section className={styles.wrap} aria-label="Technology stack">
      <div className={styles.skills}>
        {SKILLS.map((skill) => (
          <span className={styles.skill} key={skill.name} title={skill.name}>
            <TechIcon className={styles.icon} name={skill.icon} size={24} aria-hidden="true" />
            <span>{skill.name}</span>
          </span>
        ))}
      </div>
    </section>
  )
}
