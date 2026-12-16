import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { posts } from "../data/content";
import { Badge, formatDate, PostCard } from "../components/ui";
import { IconCalendar, IconArrowLeft, IconArrowRight } from "../components/Icons";

export default function PostDetail() {
  const { slug } = useParams();
  const { t, lang, isRTL } = useLanguage();
  const Back = isRTL ? IconArrowRight : IconArrowLeft;

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="section">
        <div className="container-page text-center">
          <h1 className="text-2xl font-bold text-ink-900">404</h1>
          <p className="mt-3 text-sm text-ink-500">{t.posts.empty}</p>
          <Link to="/posts" className="btn-primary mt-6">
            {t.common.backToPosts}
          </Link>
        </div>
      </section>
    );
  }

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const tone = post.category === "congratulations" ? "red" : "green";

  return (
    <>
      <section className="bg-green-800">
        <div className="container-page py-12 md:py-16">
          <Link
            to="/posts"
            className="inline-flex items-center gap-2 text-sm font-bold text-green-100 hover:text-white"
          >
            <Back className="h-4 w-4" />
            {t.common.backToPosts}
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge tone={tone}>{t.posts.categories[post.category] ?? post.category}</Badge>
            <span className="inline-flex items-center gap-1.5 text-xs text-green-200">
              <IconCalendar className="h-4 w-4" />
              {formatDate(post.date, lang)}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-bold text-white md:text-4xl">
            {post.title[lang]}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-green-50/80">{post.excerpt[lang]}</p>
        </div>
      </section>

      <article className="section">
        <div className="container-page">
          <div className="max-w-narrow">
            {post.image && (
              <figure className="mb-8 overflow-hidden rounded-3xl border border-ink-100 shadow-card">
                <img
                  src={post.image}
                  alt={post.title[lang]}
                  className="aspect-[16/9] w-full object-cover"
                />
              </figure>
            )}

            {post.body[lang].map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-ink-700">
                {paragraph}
              </p>
            ))}

            <div className="mt-8 rounded-2xl border border-ink-100 bg-sand p-4">
              <p className="text-xs text-ink-400">{t.posts.shareHint}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                {t.common.contactMe}
              </Link>
              <Link to="/programme" className="btn-ghost">
                {t.common.seeProgramme}
              </Link>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section section-alt border-t border-ink-100">
          <div className="container-page">
            <h2 className="text-xl font-bold text-ink-900 md:text-2xl">{t.posts.relatedTitle}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}