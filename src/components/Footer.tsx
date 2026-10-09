import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, FileText, Instagram, Mail, MapPin, Phone } from "lucide-react";
import Newsletter from "@/eco/Newsletter";
import { TLink } from "@/eco/transition";
import { BRANCHES, COORDONNEES, LIENS, POLES, SITES_KEMETED } from "@/eco/ecosystem";
import type { TransitionKind } from "@/eco/transition";

type Lien = { n: string; h: string; kind?: TransitionKind; color?: string };

const ECOSYSTEME: Lien[] = [
  ...BRANCHES.map((b) => ({ n: b.nom, h: b.to, kind: b.transition })),
  ...POLES.map((p) => ({ n: p.nom, h: `/pole/${p.slug}`, kind: "pole" as const, color: p.couleur })),
];

const ASSOCIATION: Lien[] = [
  { n: "À propos", h: "/about" },
  { n: "Nos actions", h: "/actions" },
  { n: "Événements", h: "/evenements" },
  { n: "Réalisations", h: "/realisations" },
  { n: "Blog", h: "/blog" },
  { n: "Projets", h: "/projects" },
  { n: "Boutique", h: "/boutique" },
  { n: "Avis", h: "/avis" },
  { n: "Faire un don", h: "/don" },
  { n: "Contact", h: "/contact" },
  { n: "Business plan", h: "/business-plan" },
];

/** Liste de liens : colonne sur ordinateur, accordéon sur téléphone. */
function Colonne({ titre, liens }: { titre: string; liens: Lien[] }) {
  const items = (classe: string) =>
    liens.map((l) => (
      <li key={l.h}>
        <TLink to={l.h} kind={l.kind ?? "or"} color={l.color} className={classe}>
          {l.n === "Business plan" && <FileText className="h-4 w-4 text-gold-deep" />}
          {l.n}
        </TLink>
      </li>
    ));
  return (
    <>
      <div className="hidden md:block">
        <div className="eco-kicker mb-5">{titre}</div>
        <ul className="space-y-1 text-sm">{items("inline-flex min-h-[32px] items-center gap-2 text-ink/75 hover:text-gold-deep")}</ul>
      </div>
      <details className="group border-b border-ink/10 md:hidden">
        <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between font-grotesk text-sm font-semibold uppercase tracking-[0.2em] text-gold-deep [&::-webkit-details-marker]:hidden">
          {titre}
          <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" />
        </summary>
        <ul className="grid grid-cols-2 gap-x-4 pb-4">{items("flex min-h-[44px] items-center gap-2 text-[15px] text-ink/80 active:text-gold-deep")}</ul>
      </details>
    </>
  );
}

const Footer = () => {
  return (
    <footer className="eco relative z-20 overflow-hidden border-t border-ink/10 !bg-sand">
      {/* Grand mot-signature qui se révèle */}
      <div className="pointer-events-none absolute -bottom-[3vw] left-0 right-0 select-none text-center" aria-hidden>
        <motion.div
          className="eco-title text-[19vw] leading-none text-ink/[0.05]"
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          KEMETED
        </motion.div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 md:pb-28 md:pt-20">
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
          <div>
            <img src="/eco/logo-noir.png" alt="Kemeted & Association" className="mb-6 h-16 w-auto" />
            <p className="mb-2 font-serif text-2xl italic text-ink/90">L'alliance des cultures, la puissance du lien.</p>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-ink/60">
              Association humanitaire créée le 14 juin 2025, pour la solidarité, l'éducation et la valorisation des
              cultures africaines et diasporiques.
            </p>

            {/* Actions rapides au pouce, sur téléphone */}
            <div className="mb-6 grid grid-cols-3 gap-2 md:hidden">
              {[
                { href: `tel:${LIENS.telephone}`, icon: Phone, label: "Appeler" },
                { href: `mailto:${LIENS.email}`, icon: Mail, label: "Écrire" },
                { href: COORDONNEES.carte, icon: MapPin, label: "Itinéraire", ext: true },
              ].map((a) => (
                <a
                  key={a.label}
                  href={a.href}
                  {...(a.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex min-h-[64px] flex-col items-center justify-center gap-1.5 rounded-2xl bg-paper text-[13px] font-medium text-ink shadow-sm active:scale-95"
                >
                  <a.icon className="h-5 w-5 text-gold-deep" />
                  {a.label}
                </a>
              ))}
            </div>

            <div className="space-y-0.5 text-sm text-ink/75">
              <a href={`mailto:${LIENS.email}`} className="flex min-h-[40px] items-center gap-3 hover:text-gold-deep">
                <Mail className="h-4 w-4 shrink-0 text-gold-deep" /> {LIENS.email}
              </a>
              <a href={`tel:${LIENS.telephone}`} className="flex min-h-[40px] items-center gap-3 hover:text-gold-deep">
                <Phone className="h-4 w-4 shrink-0 text-gold-deep" /> {LIENS.telephoneAffiche}
              </a>
              <a href={COORDONNEES.carte} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center gap-3 py-1 hover:text-gold-deep">
                <MapPin className="h-4 w-4 shrink-0 text-gold-deep" />
                <span>
                  {COORDONNEES.rue}, {COORDONNEES.ville}
                </span>
              </a>
              <a href={LIENS.instagram} target="_blank" rel="noopener noreferrer" className="flex min-h-[40px] items-center gap-3 hover:text-gold-deep">
                <Instagram className="h-4 w-4 shrink-0 text-gold-deep" /> {LIENS.instagramPseudo}
                <ArrowUpRight className="h-3.5 w-3.5 text-ink/30" />
              </a>
            </div>
          </div>

          <Colonne titre="Écosystème" liens={ECOSYSTEME} />
          <Colonne titre="Association" liens={ASSOCIATION} />
        </div>

        {/* Les autres sites Kemeted */}
        <div className="mt-10 md:mt-14">
          <div className="eco-kicker mb-4">Nos sites</div>
          <div className="chips-scroll grid gap-3 sm:grid-cols-3">
            {SITES_KEMETED.map((site) => (
              <a
                key={site.url}
                href={site.url}
                className="group flex min-h-[72px] w-[78vw] max-w-[320px] items-center gap-3 rounded-2xl border border-ink/[0.08] bg-paper p-2.5 pr-4 transition-colors hover:border-gold/60 sm:w-auto sm:max-w-none"
              >
                <img src={site.image} alt="" className="h-14 w-14 shrink-0 rounded-xl object-cover" loading="lazy" />
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-lg font-semibold leading-tight">{site.nom}</span>
                  <span className="block truncate text-xs text-ink/55">{site.texte}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-deep" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 grid items-center gap-5 rounded-3xl border border-ink/[0.08] bg-paper p-5 sm:p-8 md:mt-14 md:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="eco-kicker mb-2">Newsletter</div>
            <div className="font-serif text-2xl leading-snug">Nos prochains événements, en avant-première.</div>
          </div>
          <Newsletter compact />
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-ink/10 pt-6 text-center text-xs leading-relaxed text-ink/50 sm:flex-row sm:text-left md:mt-12">
          <span>© {new Date().getFullYear()} {COORDONNEES.nom}. Association loi 1901 créée le {COORDONNEES.creation}.</span>
          <span>
            SIREN {COORDONNEES.siren}, RNA {COORDONNEES.rna}. Siège : {COORDONNEES.siege}.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
