import { notFound } from 'next/navigation';
import { getPostBySlug, plainText } from '@/lib/wordpress';

export const revalidate = 60;

export default async function ContentPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  if (slug.length !== 1) notFound();
  let post;
  try {
    post = await getPostBySlug(slug[0]);
  } catch {
    notFound();
  }
  if (!post) notFound();

  return (
    <main className="container">
      <article className="article">
        <div className="eyebrow">SeeZn Blog · Article</div>
        <h1>{plainText(post.title.rendered)}</h1>
        <div className="meta">{new Date(post.date).toLocaleDateString('zh-CN')}</div>
        <div className="article-content" dangerouslySetInnerHTML={{ __html: post.content.rendered }} />
      </article>
    </main>
  );
}
