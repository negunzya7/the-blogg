import './globals.css';
import Header from './components/header';
import { Footer } from './components/footer';

export const metadata = {
  title: { default: 'The Blog — Personal Blog', template: '%s | The Blog' },
  description: 'A personal blog about design, development and creative work.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{document.documentElement.dataset.theme=localStorage.getItem('blog-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}` }} />
      </head>
      <body id="top"><div className="site-shell"><Header />{children}<Footer /></div></body>
    </html>
  );
}
