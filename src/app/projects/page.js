import Link from 'next/link';
import { posts } from '../data';
export const metadata = { title: 'Projects' };
export default function Projects() {
  return <main className="prose-page"><span className="eyebrow">Portfolio</span><h1>Projects & explorations</h1><p>Notes on the experiments and creative processes behind the articles.</p>{posts.filter(p => ['designing-with-intention','prototyping-ideas','creative-collaboration'].includes(p.slug)).map(p => <article className="project-entry" key={p.slug}><h2><Link href={'/posts/' + p.slug}>{p.title} ↗</Link></h2><p>{p.description}</p></article>)}</main>;
}
