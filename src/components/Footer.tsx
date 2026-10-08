import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Instagram, Mail, MapPin, Phone } from "lucide-react";
import Newsletter from "@/eco/Newsletter";
import { TLink } from "@/eco/transition";
import { BRANCHES, COORDONNEES, LIENS, POLES } from "@/eco/ecosystem";

const Footer = () => {
  return (
    <footer className="eco relative z-20 overflow-hidden border-t border-ink/10 !bg-sand">
      {/* Grand mot-signature qui se révèle */}
      <div className="pointer-events-none absolute -bottom-[3vw] left-0 right-0 select-none text-center">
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

      <div className="relative mx-auto max-w-6xl px-5 pb-28 pt-20 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <img src="/eco/logo-noir.png" alt="Kemeted & Association" className="mb-6 h-16 w-auto" />
            <p className="mb-2 font-serif text-2xl italic text-ink/90">L'alliance des cultures, la puissance du lien.</p>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-ink/60">
              Association humanitaire créée le 14 juin 2025, pour la solidarité, l'éducation et la valorisation des
              cultures africaines et diasporiques.
            </p>
            <div className="space-y-2 text-sm text-ink/75">
              <a href={`mailto:${LIENS.email}`} className="flex items-center gap-3 hover:text-gold-deep">
                <Mail className="h-4 w-4 text-gold-deep" /> {LIENS.email}
              </a>
              <a href={`tel:${LIENS.telephone}`} className="flex items-center gap-3 hover:text-gold-deep">
                <Phone className="h-4 w-4 text-gold-deep" /> {LIENS.telephoneAffiche}
              </a>
              <a href={COORDONNEES.carte} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-gold-deep">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                <span>
                  {COORDONNEES.rue}
                  <br />
                  {COORDONNEES.ville}
                </span>
              </a>
              <a href={LIENS.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold-deep">
                <Instagram className="h-4 w-4 text-gold-deep" /> {LIENS.instagramPseudo}
              </a>
            </div>
          </div>

          <div>
            <div className="eco-kicker mb-5">Écosystème</div>
            <ul className="space-y-2.5 text-sm">
              {BRANCHES.map((b) => (
                <li key={b.slug}>
                  <TLink to={b.to} kind={b.transition} className="group inline-flex items-center gap-1 text-ink/75 hover:text-gold-deep">
                    {b.nom}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </TLink>
                </li>
              ))}
              {POLES.map((p) => (
                <li key={p.slug}>
                  <TLink to={`/pole/${p.slug}`} kind="pole" color={p.couleur} className="text-ink/75 hover:text-gold-deep">
                    {p.nom}
                  </TLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="eco-kicker mb-5">Association</div>
            <ul className="space-y-2.5 text-sm">
              {[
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
              ].map((l) => (
                <li key={l.h}>
                  <TLink to={l.h} className="text-ink/75 hover:text-gold-deep">
                    {l.n}
                  </TLink>
                </li>
              ))}
              <li>
                <TLink
                  to="/business-plan"
                  className="mt-2 inline-flex items-center gap-2 rounded-full border border-gold/40 px-3 py-1.5 text-gold-deep hover:bg-gold hover:text-ink"
                >
                  <FileText className="h-4 w-4" /> Business plan
                </TLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 grid items-center gap-6 rounded-3xl border border-ink/[0.08] bg-paper p-6 sm:p-8 md:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="eco-kicker mb-2">Newsletter</div>
            <div className="font-serif text-2xl leading-snug">Nos prochains événements, en avant-première.</div>
          </div>
          <Newsletter compact />
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink/10 pt-6 text-center text-xs text-ink/45 sm:flex-row sm:text-left">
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
