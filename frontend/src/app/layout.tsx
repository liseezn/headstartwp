import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SeeZn Blog',
  description: 'Articles and updates from SeeZn.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <a className="brand" href="/">SeeZn Blog</a>
            <nav className="nav" aria-label="主导航">
              <a href="/">首页</a>
              <a href="/blog">文章</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer"><div className="header-inner">Powered by WordPress · HeadstartWP</div></footer>
      </body>
    </html>
  );
}
