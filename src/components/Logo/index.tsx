import { TimerIcon } from 'lucide-react';
import styles from './styles.module.css';

export function Logo() {
  return <div className={styles.logo_home}>
    <a className={styles.logoLink} href='#'>
      <TimerIcon/>

      <span>
        Aloy
      </span>
    </a>
    
    </div>;
}
