import Link from 'next/link';
export function Footer() {
  return <footer className="site-footer"><span>© {new Date().getFullYear()} The Blog</span><div className="footer-links"><Link href="/about-us">About</Link><Link href="/projects">Projects</Link><Link href="/newsletter">Newsletter</Link><a href="#top" className="text-link">Back to top</a></div></footer>;
}
