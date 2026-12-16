import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { useLanguage } from "./i18n/LanguageContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Programme from "./pages/Programme";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";
import Contact from "./pages/Contact";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function TitleSync() {
  const { t, lang } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    const section = pathname.split("/")[1];
    const map = {
      "": t.meta.siteName,
      parcours: `${t.nav.about} — ${t.meta.siteName}`,
      programme: `${t.nav.programme} — ${t.meta.siteName}`,
      posts: `${t.nav.posts} — ${t.meta.siteName}`,
      contact: `${t.nav.contact} — ${t.meta.siteName}`,
    };
    document.title = map[section] ?? t.meta.siteName;
  }, [pathname, t, lang]);

  return null;
}

function NotFound() {
  const { t } = useLanguage();
  return (
    <section className="section">
      <div className="container-page text-center">
        <p className="font-heading text-6xl font-bold text-green-200">404</p>
        <h1 className="mt-4 text-2xl font-bold text-ink-900">Page introuvable</h1>
        <p className="mt-3 text-sm text-ink-500">{t.meta.tagline}</p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <ScrollToTop />
      <TitleSync />
      <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/parcours" element={<About />} />
          <Route path="/programme" element={<Programme />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/:slug" element={<PostDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}