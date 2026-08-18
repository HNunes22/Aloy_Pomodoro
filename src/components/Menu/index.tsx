import { HomeIcon, RotateCcwClockIcon, SettingsIcon, SunIcon } from 'lucide-react';
import styles from './styles.module.css';

export function Menu() {
  return <nav className={styles.menu_home}>
    <a className={styles.menuLink} href='#'>
      <HomeIcon />
    </a>

    <a className={styles.menuLink} href='#'>
      <RotateCcwClockIcon />
    </a>

    <a className={styles.menuLink} href='#'>
      <SettingsIcon />
    </a>

    <a className={styles.menuLink} href='#'>
      <SunIcon />
    </a>
    
    </nav>;
}
