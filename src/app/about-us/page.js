import Link from 'next/link';
export const metadata = { title: 'About' };
export default function About() {
  return <main className="prose-page"><span className="eyebrow">About</span><h1>About the blog</h1><p>The Blog is a personal space for ideas about design, creative work and the places that inspire us.</p><p>Explore short articles on visual hierarchy, collaboration, research and the process of making things.</p><Link className="text-link" href="/#all-posts">Explore the articles →</Link></main>;
}
