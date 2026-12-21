import { Cards } from './components/card';
import { Header1 } from './components/header1';
import { posts } from './data';
import Link from 'next/link';
export default async function Home({ searchParams }) {
  const { tag } = await searchParams;
  const tags = [...new Set(posts.flatMap(post => post.tags))].sort();
  const filtered = typeof tag === 'string' ? posts.filter(post => post.tags.includes(tag)) : posts;
  return <main>
    <Header1 />
    {!tag && <section className="recent-section" aria-labelledby="recent-heading">
      <h2 id="recent-heading">Recent blog posts</h2>
      <div className="recent-grid">
        <Cards article={posts[0]} featured />
        <div className="recent-side">{posts.slice(1, 3).map(post => <Cards key={post.slug} article={post} />)}</div>
      </div>
    </section>}
    <section id="all-posts" className="all-section" aria-labelledby="all-heading">
      <div className="section-heading"><h2 id="all-heading">{tag ? `Posts tagged ${tag}` : 'All blog posts'}</h2><span>{filtered.length} posts</span></div>
      <div className="filter-tags" aria-label="Filter posts by topic">
        <Link className={!tag ? 'filter active' : 'filter'} href="/#all-posts">All</Link>
        {tags.map(t => <Link key={t} className={tag === t ? 'filter active' : 'filter'} href={'/?tag=' + encodeURIComponent(t) + '#all-posts'}>{t}</Link>)}
      </div>
      <div className="post-grid">{filtered.map(post => <Cards key={post.slug} article={post} />)}</div>
      {!filtered.length && <p>No posts found. <Link href="/#all-posts">View all posts</Link></p>}
    </section>
  </main>;
}
