import Link from 'next/link';
import { getPosts, plainText, featuredImage } from '@/lib/wordpress';

export const revalidate = 60;

export default async function HomePage() {
  try {
    const posts = await getPosts();
    return (
      <main className="container">
        <div className="eyebrow">Independent publishing</div>
        <h1>记录想法，分享发现。</h1>
        <p className="lead">这里汇集来自 SeeZn Blog 的最新文章与内容更新。</p>
        <section className="post-grid" aria-label="最新文章">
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
        {posts.length === 0 ? <p className="lead">目前还没有公开文章。</p> : null}
      </main>
    );
  } catch (error) {
    return (
      <main className="container">
        <div className="eyebrow">WordPress connection</div>
        <h1>内容源暂时无法连接</h1>
        <div className="notice">
          前端已经启动，但无法读取 WordPress REST API。请确认站点已开放 <code>/wp-json/wp/v2/</code>，
          并检查防火墙、REST API 权限和域名证书。
          <p>{error instanceof Error ? error.message : 'Unknown connection error'}</p>
        </div>
      </main>
    );
  }
}
