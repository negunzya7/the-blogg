'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const links = [['Blog', '/'], ['Projects', '/projects'], ['About', '/about-us'], ['Newsletter', '/newsletter']];
function Sun() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg> }
function Moon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/></svg> }
export default function Header() {
  const [theme, setTheme] = useState('light');
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  useEffect(() => { setTheme(document.documentElement.dataset.theme || 'light'); }, []);
  useEffect(() => { setMenu(false); }, [path]);
  function toggle() {
    const next = theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('blog-theme', next); } catch {}
    setTheme(next);
  }
  return <header className="site-header">
    <Link href="/" className="brand">Your Name<span className="brand-dot">.</span></Link>
    <div className="header-actions">
      <nav className={menu ? 'navigation open' : 'navigation'} aria-label="Main navigation">
        {links.map(([label, href]) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setMenu(false)}>{label}</Link>)}
      </nav>
      <button className="theme-toggle" onClick={toggle} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title="Toggle color theme"><Sun/><Moon/><span className={theme === 'dark' ? 'toggle-knob dark' : 'toggle-knob'}/></button>
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? '✕' : '☰'}</button>
    </div>
  </header>;
}
