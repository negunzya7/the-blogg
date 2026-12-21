import Link from 'next/link';
import { formatDate } from '../data';
export function Cards({ article, featured = false }) {
  return <article className={featured ? 'post-card featured-card' : 'post-card'}>
    <Link href={'/posts/' + article.slug} className="post-link">
      <div className="post-image"><img src={article.image} alt="" /></div>
      <div className="post-content">
        <time dateTime={article.date}>{formatDate(article.date)}</time>
        <h3>{article.title}</h3>
        <p>{article.description}</p>
      </div>
    </Link>
    <div className="tags">{article.tags.map(tag => <Link key={tag} href={'/?tag=' + encodeURIComponent(tag) + '#all-posts'} className="tag">{tag}</Link>)}</div>
  </article>;
}
