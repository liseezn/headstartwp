const WP_URL = (process.env.NEXT_PUBLIC_HEADLESS_WP_URL || 'https://blog.liseezn.top').replace(/\/$/, '');

export type WPPost = {
  id: number;
  slug: string;
  date: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url?: string; alt_text?: string }>;
    'wp:term'?: Array<Array<{ name: string; link: string }>>;
  };
};

async function wpFetch<T>(path: string): Promise<T> {
  const response = await fetch(`${WP_URL}/wp-json/wp/v2/${path}`, {
    next: { revalidate: 60 },
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`WordPress API returned HTTP ${response.status} for ${path}`);
  }
  return response.json() as Promise<T>;
}

export async function getPosts(): Promise<WPPost[]> {
  return wpFetch<WPPost[]>('posts?per_page=10&_embed=1');
}

export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  const posts = await wpFetch<WPPost[]>(`posts?slug=${encodeURIComponent(slug)}&_embed=1`);
  if (posts[0]) return posts[0];
  const pages = await wpFetch<WPPost[]>(`pages?slug=${encodeURIComponent(slug)}&_embed=1`);
  return pages[0] ?? null;
}

export function plainText(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

export function featuredImage(post: WPPost): string | null {
  return post._embedded?.['wp:featuredmedia']?.[0]?.source_url ?? null;
}
