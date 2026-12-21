import { notFound } from 'next/navigation';
import Link from 'next/link';
import { posts, formatDate } from '../../data';
export function generateStaticParams() { return posts.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; return { title: posts.find(p => p.slug === slug)?.title || 'Post' }; }
export default async function Post({ params }) {
  const { slug } = await params;
  const post = posts.find(p => p.slug === slug);
  if (!post) notFound();
  return <main className="prose-page"><Link className="text-link" href="/#all-posts">← All posts</Link><h1>{post.title}</h1><time dateTime={post.date}>{formatDate(post.date)}</time><img className="article-image" src={post.image} alt=""/><p>{post.description}</p>{post.body.map((p, i) => <p key={i}>{p}</p>)}<div className="tags">{post.tags.map(t => <Link className="tag" key={t} href={'/?tag=' + encodeURIComponent(t) + '#all-posts'}>{t}</Link>)}</div></main>;
}
