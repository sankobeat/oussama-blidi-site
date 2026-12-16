import { useMemo, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { posts } from "../data/content";
import { PostCard } from "../components/ui";

const CATEGORIES = ["congratulations", "plans", "statements", "events"];

export default function Posts() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState("all");

  const visible = useMemo(
    () => (filter === "all" ? posts : posts.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <>
      {/* Page header */}
      <section className="bg-green-800">
        <div className="container-page py-14 md:py-16">
          <p className="eyebrow text-green-200">{t.nav.posts}</p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">{t.posts.title}</h1>
          <p className="mt-3 max-w-2xl text-base text-green-50/80">{t.posts.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={
                "rounded-full border px-4 py-2 text-sm font-bold transition-colors " +
                (filter === "all"
                  ? "border-green-700 bg-green-700 text-white"
                  : "border-ink-200 bg-white text-ink-600 hover:border-green-300 hover:bg-green-50")
              }
            >
              {t.posts.allFilter}
            </button>

            {CATEGORIES.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={
                  "rounded-full border px-4 py-2 text-sm font-bold transition-colors " +
                  (filter === key
                    ? "border-green-700 bg-green-700 text-white"
                    : "border-ink-200 bg-white text-ink-600 hover:border-green-300 hover:bg-green-50")
                }
              >
                {t.posts.categories[key]}
              </button>
            ))}
          </div>

          {/* Grid */}
          {visible.length === 0 ? (
            <p className="mt-14 text-center text-sm text-ink-400">{t.posts.empty}</p>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}