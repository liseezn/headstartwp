import Link from 'next/link';
import { getPosts, plainText, featuredImage } from '@/lib/wordpress';

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <main className="container">
      <div className="eyebrow">Archive</div>
      <h1>全部文章</h1>
      <p className="lead">来自 WordPress 的公开文章。</p>
      <section className="post-grid">
        {posts.map((post) => {
          const image = featuredImage(post);
          return (
            <Link className="post-card" href={`/${post.slug}`} key={post.id}>
              {image ? <img src={image} alt="" loading="lazy" /> : null}
              <div className="post-copy">
                <h2>{plainText(post.title.rendered)}</h2>
                <p>{plainText(post.excerpt.rendered).slice(0, 180)}</p>
                <div className="meta">{new Date(post.date).toLocaleDateString('zh-CN')}</div>
              </div>
            </Link>
          );
        })}
      </section>
      {posts.length === 0 ? <p className="lead">暂无公开文章。</p> : null}
    </main>
  );
}
