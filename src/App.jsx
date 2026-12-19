import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useLanguage } from "./i18n/LanguageContext";
import { posts } from "./data/content";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ButtonLink, Container, Ornament } from "./components/ui";
import Home from "./pages/Home";
import About from "./pages/About";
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
    let title = t.meta.titleHome;
    let description = t.meta.descHome;

    if (pathname === "/parcours") {
      title = t.meta.titleAbout;
      description = t.meta.descAbout;
    } else if (pathname === "/posts") {
      title = t.meta.titlePosts;
      description = t.meta.descPosts;
    } else if (pathname.startsWith("/posts/")) {
      const slug = pathname.split("/")[2];
      const post = posts.find((item) => item.slug === slug);
      title = post
        ? `${post.title[lang]} — ${t.meta.siteName}`
        : `${t.nav.posts} — ${t.meta.siteName}`;
      description = post ? post.excerpt[lang] : t.meta.descPosts;
    } else if (pathname === "/contact") {
      title = t.meta.titleContact;
      description = t.meta.descContact;
    }

    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);
  }, [pathname, t, lang]);

  return null;
}

function NotFound() {
  const { t, lang } = useLanguage();
  const isFr = lang === "fr";

  return (
    <section className="relative isolate overflow-hidden bg-paper-100 py-28 text-center sm:py-36">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-paper-dots opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
      />
      <Container className="relative">
        <Ornament className="mx-auto h-14 w-14 text-gold-400/70" />
        <p className="mt-5 font-french text-6xl font-semibold leading-none text-gold-400/60">404</p>
        <h1 className="mt-5 text-[2.2rem] font-bold leading-[1.45] text-pine-950 sm:text-[2.7rem]">
          {isFr ? "Page introuvable" : "لم نعثر على الصفحة"}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-8 text-ink-500">
          {isFr
            ? "Le lien est peut-être erroné, ou la page a été déplacée."
            : "قد يكون الرابط غير صحيح، أو أن الصفحة نُقلت من مكانها."}
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink to="/" variant="primary">
            {t.common.backHome}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-paper-50">
      <ScrollToTop />
      <TitleSync />
      <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/parcours" element={<About />} />
          <Route path="/programme" element={<Navigate to="/parcours" replace />} />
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
