import { useEffect, useRef, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Clock, Heart, Link2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Newsletter from "@/eco/Newsletter";
import { TLink } from "@/eco/transition";
import { ARTICLES, articleParSlug, type BlocArticle } from "@/eco/blog";
import { POLE_META, dateLongue } from "@/eco/poles-meta";
import { Couverture } from "./Blog";
import { updatePageSEO } from "@/utils/seo";
import { useVersionContenu } from "@/admin/donnees";

function Bloc({ b }: { b: BlocArticle }) {
  if (b.t === "h2")
    return (
      <h2 className="eco-title mb-5 mt-14 flex gap-3 text-3xl sm:text-4xl">
        <span className="mt-3 h-[3px] w-6 shrink-0 rounded-full bg-gold" />
        {b.text}
      </h2>
    );
  if (b.t === "h3") return <h3 className="mb-3 mt-8 font-grotesk text-xl font-semibold">{b.text}</h3>;
  if (b.t === "ul")
    return (
      <ul className="my-6 space-y-3">
        {b.items.map((it) => {
          const k = it.indexOf(" : ");
          return (
            <li key={it} className="flex gap-3 text-[17px] leading-relaxed text-ink/80">
              <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
              <span>
                {k > 0 && k < 70 ? (
                  <>
                    <strong className="font-semibold text-ink">{it.slice(0, k)}</strong>
                    {it.slice(k)}
                  </>
                ) : (
                  it
                )}
              </span>
            </li>
          );
        })}
      </ul>
    );
  return <p className="my-5 text-[17px] leading-[1.8] text-ink/80">{b.text}</p>;
}

export default function ArticleBlog() {
  const { slug } = useParams();
  useVersionContenu();
  const a = articleParSlug(slug);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(heroP, [0, 1], ["0%", "18%"]);
  const [copie, setCopie] = useState(false);

  useEffect(() => {
    if (!a) return;
    updatePageSEO({
      title: `${a.titre} | Blog Kemeted`,
      description: a.resume,
      keywords: a.motCle,
      canonical: `https://kemeted-association.org/blog/${a.slug}`,
    });
  }, [a]);

  if (!a) return <Navigate to="/blog" replace />;
  const m = POLE_META[a.pole];
  const idx = ARTICLES.indexOf(a);
  const suivant = ARTICLES[(idx + 1) % ARTICLES.length];
  const lies = [...ARTICLES.filter((x) => x !== a && x.pole === a.pole), ...ARTICLES.filter((x) => x !== a && x.pole !== a.pole)].slice(0, 3);

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopie(true);
      setTimeout(() => setCopie(false), 2000);
    } catch {
      /* presse-papiers indisponible */
    }
  };

  return (
    <div className="eco min-h-screen">
      <motion.div className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gold" style={{ scaleX: progress }} />
      <Header />
      <main id="contenu" tabIndex={-1} key={a.slug}>
        <header ref={heroRef} className="px-5 pb-12 pt-32 sm:px-10">
          <div className="mx-auto max-w-4xl">
            <TLink to="/blog" className="mb-6 inline-flex min-h-[44px] items-center gap-2 text-sm text-ink/60 hover:text-gold-deep">
              <ArrowLeft className="h-4 w-4" /> Tous les articles
            </TLink>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <TLink to={m.to} kind={m.kind} color={m.couleur} className="inline-flex min-h-[44px] items-center font-grotesk text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: m.couleur }}>
                {m.label}
              </TLink>
            </motion.div>
            <motion.h1
              className="eco-title mt-4 text-4xl leading-[1.05] sm:text-6xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {a.titre}
            </motion.h1>
            <motion.div
              className="mt-6 flex flex-wrap items-center gap-4 text-sm text-ink/55"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <span className="flex items-center gap-2">
                <img src="/eco/corbeau-noir.png" alt="" className="h-5 w-auto" /> Kemeted & Association
              </span>
              <span>{dateLongue(a.date)}</span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" /> {a.lecture} min de lecture
              </span>
            </motion.div>
          </div>
          <motion.div
            className="group relative mx-auto mt-10 aspect-[16/8] max-w-6xl overflow-hidden rounded-3xl"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div className="absolute inset-[-10%_0]" style={{ y: imgY }}>
              <Couverture a={a} />
            </motion.div>
          </motion.div>
        </header>

        <article className="px-5 pb-16 sm:px-10">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_minmax(0,680px)_1fr]">
            <aside className="hidden lg:block">
              <div className="sticky top-28 flex flex-col items-end gap-2">
                <button onClick={copier} className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 hover:bg-ink hover:text-paper" aria-label="Copier le lien">
                  {copie ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                </button>
              </div>
            </aside>
            <div>
              <p className="border-l-2 border-gold pl-5 font-serif text-2xl italic leading-snug text-ink/80">{a.resume}</p>
              {a.blocs.map((b, i) => (
                <Bloc key={i} b={b} />
              ))}
              <div className="mt-14 flex flex-col gap-3 rounded-3xl bg-sand p-7 sm:flex-row sm:items-center sm:justify-between">
                <div className="font-serif text-2xl">Envie d'agir avec nous ?</div>
                <div className="flex flex-wrap gap-2">
                  <TLink to="/don" className="eco-btn-gold">
                    <Heart className="h-4 w-4" /> Faire un don
                  </TLink>
                  <TLink to={m.to} kind={m.kind} color={m.couleur} className="eco-btn-ghost">
                    {m.label}
                  </TLink>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Article suivant */}
        <section className="px-5 pb-16 sm:px-10">
          <TLink to={`/blog/${suivant.slug}`} className="group mx-auto flex max-w-6xl items-center justify-between gap-6 border-y border-ink/10 py-10">
            <div>
              <div className="eco-kicker mb-2">Article suivant</div>
              <div className="eco-title text-3xl transition-colors group-hover:text-gold-deep sm:text-4xl">{suivant.titre}</div>
            </div>
            <ArrowRight className="h-8 w-8 shrink-0 transition-transform group-hover:translate-x-2" />
          </TLink>
        </section>

        <section className="px-5 pb-20 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="eco-kicker mb-6">À lire aussi</div>
            <div className="grid gap-6 md:grid-cols-3">
              {lies.map((x) => (
                <TLink key={x.slug} to={`/blog/${x.slug}`} className="eco-card group overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Couverture a={x} />
                  </div>
                  <div className="p-5">
                    <div className="font-grotesk text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: POLE_META[x.pole].couleur }}>
                      {POLE_META[x.pole].label}
                    </div>
                    <div className="eco-title mt-2 text-xl leading-snug">{x.titre}</div>
                  </div>
                </TLink>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-sand px-5 py-20 sm:px-10">
          <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">
            <h2 className="eco-title text-4xl sm:text-5xl">Ne manquez ni nos articles ni nos événements.</h2>
            <Newsletter />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
