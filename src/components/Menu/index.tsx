import { HomeIcon, MoonIcon, RotateCcwClockIcon, SettingsIcon, SunIcon } from 'lucide-react';
import styles from './styles.module.css';
import React, { useState, useEffect } from 'react';

export function Menu() {
  type themeName = 'dark' | 'light';
  const [theme, setTheme] = useState<themeName>(() => {
    const loadingTheme = localStorage.getItem('theme') as themeName || 'dark';
    return loadingTheme;
  });

  const nextThemeIcon  = {
    dark: <SunIcon/>,
    light: <MoonIcon/>
  }

  function handleThemeChange(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>){
    event.preventDefault();

    setTheme(prevTheme => {
      const nextTheme = prevTheme === 'dark' ? 'light' : 'dark';
      return nextTheme;
    });
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);

    localStorage.setItem('theme', theme);

    return () => {
      console.log("Clean Page!");
    };
  }, [theme]);

  return <nav className={styles.menu_home}>
    <a className={styles.menuLink} href='#' aria-label='Go Home' title='Go Home'>
      <HomeIcon />
    </a>

    <a className={styles.menuLink} href='#' aria-label='Go Historical' title='Go Historical'>
      <RotateCcwClockIcon />
    </a>

    <a className={styles.menuLink} href='#' aria-label='Go Settings' title='Go Settings'>
      <SettingsIcon />
    </a>

    <a className={styles.menuLink} href='#' aria-label='Change Theme' title='Change Theme' onClick={handleThemeChange}>
      {nextThemeIcon[theme]}
    </a>
    
    </nav>;
}