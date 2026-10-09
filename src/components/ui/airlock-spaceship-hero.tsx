"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

/* -------------------------------------------------------------------------- */
/*  AIRLOCK : héros vidéo verrouillé, piloté par le défilement.               */
/*                                                                            */
/*  Tant que le héros occupe l'écran, la page ne bouge pas : le body est      */
/*  figé en position:fixed. La molette, le tactile et le clavier pilotent     */
/*  video.currentTime, dans les deux sens. Quand la vidéo arrive au bout et   */
/*  que le visiteur continue, la page lui est rendue. En remontant tout en    */
/*  haut, le verrou reprend sur la dernière image et la séquence se rejoue    */
/*  à l'envers. Les visiteurs « mouvements réduits » ne sont jamais bloqués.   */
/* -------------------------------------------------------------------------- */

export type AirlockTheme = "vacuum" | "ember" | "ice"

interface Palette {
    backdrop: string
    text: string
    muted: string
    bar: string
}

const PALETTES: Record<AirlockTheme, Palette> = {
    vacuum: {
        backdrop: "#05070d",
        text: "#f2f4f8",
        muted: "rgba(240,244,248,0.72)",
        bar: "linear-gradient(90deg, rgba(255,255,255,0.45), rgba(255,255,255,0.95))",
    },
    ember: {
        backdrop: "#0d0705",
        text: "#fdf1e7",
        muted: "rgba(253,241,231,0.72)",
        bar: "linear-gradient(90deg, rgba(255,176,102,0.45), rgba(255,214,168,0.95))",
    },
    ice: {
        backdrop: "#04090f",
        text: "#eaf4ff",
        muted: "rgba(234,244,255,0.72)",
        bar: "linear-gradient(90deg, rgba(120,190,255,0.45), rgba(214,236,255,0.95))",
    },
}

/** Une étape du récit : visible quand la vidéo est entre `from` et `to` (0 à 1). */
export interface AirlockChapter {
    id: string
    from: number
    to: number
    /** Nom court affiché dans la barre de chapitres. */
    label: string
    content: React.ReactNode
    /** Emplacement du panneau à l'écran. */
    align?: "left" | "right" | "full"
}

export interface AirlockHeroProps {
    /** Vidéo à piloter. Même origine (ou CORS) et encodée avec des images clés rapprochées. */
    videoSrc?: string
    /** Version allégée pour téléphone (images clés plus rapprochées). */
    videoSrcMobile?: string
    /**
     * Sur téléphone : suite d'images dessinées à la place de la vidéo. Bien plus
     * fluide que la recherche dans une vidéo, surtout sur iPhone.
     */
    framesMobile?: { count: number; src: (i: number) => string }
    posterSrc?: string
    title?: React.ReactNode
    scrollHint?: string
    /** Phrase finale, révélée sur le dernier cinquième. "" pour la retirer. */
    tagline?: React.ReactNode
    signature?: { name: string; url: string } | false
    /** Distance de défilement pour parcourir toute la vidéo. */
    scrubDistance?: number
    /** Distance passée sur la dernière image avant de rendre la page. */
    holdDistance?: number
    theme?: AirlockTheme
    skipLabel?: string
    /** Étapes d'informations qui apparaissent au fil de la vidéo. */
    chapters?: AirlockChapter[]
    /** Met le défilement en pause (par exemple quand un panneau de détail est ouvert). */
    paused?: boolean
    /** Part de la vidéo sur laquelle le titre s'efface. */
    titleOut?: number
    /** Début de la phrase finale, en part de la vidéo. */
    taglineFrom?: number
    className?: string
    style?: React.CSSProperties
}

const DEFAULT_VIDEO = "/eco/nexus/airlock.mp4"
const DEFAULT_POSTER = "/eco/nexus/poster.jpg"
const SANS = "'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"

const KEY_STEPS: Record<string, number> = {
    ArrowDown: 140,
    ArrowUp: -140,
    PageDown: 700,
    PageUp: -700,
    " ": 700,
    End: Number.MAX_SAFE_INTEGER,
    Home: Number.MIN_SAFE_INTEGER,
}

function clamp(v: number, min: number, max: number) {
    return Math.min(max, Math.max(min, v))
}

export default function AirlockHero({
    videoSrc = DEFAULT_VIDEO,
    videoSrcMobile,
    framesMobile,
    posterSrc = DEFAULT_POSTER,
    title = "THE AIRLOCK OPENS",
    scrollHint = "SCROLL",
    tagline = "Everything you know fits in one half of the frame.",
    signature = false,
    scrubDistance = 3200,
    holdDistance = 1100,
    theme = "vacuum",
    skipLabel = "Skip intro",
    chapters = [],
    paused = false,
    titleOut = 0.35,
    taglineFrom = 0.82,
    className,
    style,
}: AirlockHeroProps) {
    const sectionRef = useRef<HTMLDivElement>(null)
    const videoRef = useRef<HTMLVideoElement>(null)
    const titleRef = useRef<HTMLDivElement>(null)
    const hintRef = useRef<HTMLDivElement>(null)
    const taglineRef = useRef<HTMLDivElement>(null)
    const barRef = useRef<HTMLDivElement>(null)
    const scrimRef = useRef<HTMLDivElement>(null)
    const releaseRef = useRef<() => void>(() => {})
    const jumpRef = useRef<(videoP: number) => void>(() => {})
    const chapterRefs = useRef<(HTMLDivElement | null)[]>([])
    const chaptersRef = useRef(chapters)
    chaptersRef.current = chapters
    const pausedRef = useRef(paused)
    pausedRef.current = paused
    const [ready, setReady] = useState(false)
    const [petitEcran] = useState(() => typeof window !== "undefined" && (window.matchMedia?.("(max-width: 767px)").matches ?? false))
    const [src] = useState(() => (videoSrcMobile && petitEcran ? videoSrcMobile : videoSrc))
    const modeImages = !!framesMobile && petitEcran
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const framesRef = useRef(framesMobile)
    framesRef.current = framesMobile
    const [active, setActive] = useState(-1)

    const palette = PALETTES[theme]

    useEffect(() => {
        const video = videoRef.current
        const section = sectionRef.current
        const canvas = canvasRef.current
        if (!section || (!video && !canvas)) return

        const reduceMotion =
            typeof window !== "undefined" &&
            (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false)

        let duration = 0
        let rafId = 0
        let target = 0
        let shown = 0
        let moved = false
        let seeking = false
        let queued: number | null = null
        let locked = false
        let lockedY = 0
        let touchY = 0
        // Au doigt : chaque glissement avance plus loin, et un geste vif continue sur son élan.
        const tactile = window.matchMedia?.("(pointer: coarse)").matches ?? false
        const GAIN_TACTILE = tactile ? 2.2 : 1.6
        const LISSAGE = tactile ? 0.15 : 0.18
        let derniereTouche = 0
        let vitesse = 0
        let elanId = 0
        let cibleDebut = 0
        let released = false
        let lastY = 0
        let lastActive = -1
        let dernierPeint = -1

        /* --- Suite d'images (téléphone) ----------------------------------- */
        const seq = canvas ? framesRef.current : undefined
        const images: (HTMLImageElement | null)[] = seq ? new Array(seq.count).fill(null) : []
        let dernierIndex = -1
        let ctx: CanvasRenderingContext2D | null = null

        function tailleCanvas() {
            if (!canvas) return
            // pas plus de pixels que les images n'en ont (480 px de large) : dessin plus rapide
            const dpr = Math.min(window.devicePixelRatio || 1, Math.max(1, 520 / Math.max(1, canvas.clientWidth)))
            canvas.width = Math.round(canvas.clientWidth * dpr)
            canvas.height = Math.round(canvas.clientHeight * dpr)
            ctx = canvas.getContext("2d")
            dernierIndex = -1
        }

        function trouver(idx: number) {
            if (!seq) return -1
            for (let d = 0; d < seq.count; d++) {
                if (images[idx - d]) return idx - d
                if (images[idx + d]) return idx + d
            }
            return -1
        }

        function couvrir(img: HTMLImageElement) {
            const cw = canvas!.width, ch = canvas!.height
            const r = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
            const w = img.naturalWidth * r, h = img.naturalHeight * r
            ctx!.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
        }

        /**
         * Dessine la position (fractionnaire) dans la suite : l'image courante, puis
         * la suivante en fondu selon la fraction, pour un mouvement continu.
         */
        function dessiner(pos: number) {
            if (!ctx || !canvas || !seq) return
            const cle = Math.round(pos * 20) / 20
            if (cle === dernierIndex) return
            const k0 = trouver(Math.floor(pos))
            if (k0 < 0) return
            dernierIndex = cle
            ctx.globalAlpha = 1
            couvrir(images[k0]!)
            const f = pos - Math.floor(pos)
            const k1 = Math.floor(pos) + 1
            if (f > 0.05 && k0 === Math.floor(pos) && images[k1]) {
                ctx.globalAlpha = f
                couvrir(images[k1]!)
                ctx.globalAlpha = 1
            }
        }

        function chargerImages() {
            if (!seq) return
            // ordre progressif : 1 image sur 8, puis sur 4, sur 2, puis toutes
            const ordre: number[] = []
            const vu = new Set<number>()
            for (const pas of [8, 4, 2, 1]) for (let i = 0; i < seq.count; i += pas) if (!vu.has(i)) { vu.add(i); ordre.push(i) }
            let enCours = 0
            const suivant = () => {
                while (enCours < 6 && ordre.length) {
                    const i = ordre.shift()!
                    enCours++
                    const img = new Image()
                    img.decoding = "async"
                    img.onload = () => {
                        images[i] = img
                        enCours--
                        if (i === 0) {
                            setReady(true)
                            dernierIndex = -1
                        }
                        dernierIndex = -1
                        suivant()
                    }
                    img.onerror = () => { enCours--; suivant() }
                    img.src = seq.src(i)
                }
            }
            suivant()
        }

        const totalDistance = scrubDistance + holdDistance
        const scrubShare = scrubDistance / totalDistance

        function seekTo(t: number) {
            if (seeking) {
                queued = t
                return
            }
            seeking = true
            video!.currentTime = t
        }

        const onSeeked = () => {
            seeking = false
            if (queued !== null) {
                const t = queued
                queued = null
                seeking = true
                video!.currentTime = t
            }
        }

        function paint(p: number) {
            const videoP = clamp(p / scrubShare, 0, 1)

            // Un poil avant la fin : certains navigateurs affichent du noir sur la toute dernière image.
            if (seq) dessiner(videoP * (seq.count - 1))
            else if (duration > 0) seekTo(Math.min(videoP * duration, duration - 0.04))

            const titleAlpha = 1 - clamp(videoP / titleOut, 0, 1)
            const taglineAlpha = clamp((videoP - taglineFrom) / (1 - taglineFrom), 0, 1)

            // Étapes : fondu d'entrée et de sortie autour de leur plage
            let act = -1
            chaptersRef.current.forEach((c, i) => {
                const el = chapterRefs.current[i]
                if (!el) return
                const fade = 0.035
                const a = clamp((videoP - c.from) / fade, 0, 1) * clamp((c.to - videoP) / fade, 0, 1)
                if (a > 0.5) act = i
                el.style.opacity = String(a)
                el.style.transform = `translateY(${(1 - a) * 26}px) scale(${0.98 + a * 0.02})`
                if (!tactile) el.style.filter = a < 1 ? `blur(${(1 - a) * 6}px)` : "none"
                el.style.pointerEvents = a > 0.6 ? "auto" : "none"
                el.style.visibility = a > 0.01 ? "visible" : "hidden"
            })
            if (act !== lastActive) {
                lastActive = act
                setActive(act)
            }

            const media = videoRef.current ?? canvasRef.current
            if (media) media.style.transform = `scale(${1 + videoP * 0.06})`
            if (scrimRef.current) {
                scrimRef.current.style.opacity = String(Math.max(titleAlpha, taglineAlpha))
            }
            if (titleRef.current) {
                const t = titleAlpha
                titleRef.current.style.opacity = String(t)
                titleRef.current.style.transform = `translateY(${(1 - t) * -24}px) scale(${0.96 + t * 0.04})`
                if (!tactile) titleRef.current.style.filter = `blur(${(1 - t) * 10}px)`
            }
            if (hintRef.current) {
                hintRef.current.style.opacity = moved ? "0" : "1"
            }
            if (taglineRef.current) {
                const t = taglineAlpha
                taglineRef.current.style.opacity = String(t)
                taglineRef.current.style.transform = `translateY(${(1 - t) * 20}px) scale(${0.97 + t * 0.03})`
                if (!tactile) taglineRef.current.style.filter = `blur(${(1 - t) * 8}px)`
                const inner = taglineRef.current.firstElementChild as HTMLElement | null
                if (inner) inner.style.pointerEvents = t > 0.9 ? "auto" : "none"
            }
            if (barRef.current) {
                barRef.current.style.transform = `scaleX(${p})`
            }
        }

        function engageLock() {
            if (locked) return
            locked = true
            released = false
            lockedY = window.scrollY
            const b = document.body.style
            b.position = "fixed"
            b.top = `-${lockedY}px`
            b.left = "0"
            b.right = "0"
            b.width = "100%"
        }

        function releaseLock() {
            if (!locked) return
            locked = false
            const y = lockedY
            const b = document.body.style
            b.position = ""
            b.top = ""
            b.left = ""
            b.right = ""
            b.width = ""
            window.scrollTo(0, y)
            released = true
            lastY = y
        }

        jumpRef.current = (v: number) => {
            if (!locked) {
                window.scrollTo({ top: section!.offsetTop, behavior: "instant" as ScrollBehavior })
                engageLock()
            }
            target = clamp(v * scrubShare, 0, 1)
            moved = true
        }

        releaseRef.current = () => {
            target = shown = 1
            moved = true
            paint(1)
            releaseLock()
        }

        function consume(deltaY: number) {
            if (!locked) return false
            // Panneau ouvert : on laisse la molette au panneau.
            if (pausedRef.current) return false
            if (target >= 1 && shown > 0.98 && deltaY > 0) {
                releaseLock()
                return false
            }
            target = clamp(target + deltaY / totalDistance, 0, 1)
            if (target > 0.001) moved = true
            return true
        }

        /**
         * Arrivée depuis une autre page : le verrou n'a pas pu se poser au montage
         * (la page n'était pas encore remontée). Tant que le visiteur n'a jamais
         * été relâché et qu'il est en haut, son premier geste vers le bas le pose.
         */
        function lockOnFirstGesture(deltaY: number) {
            if (!locked && !released && deltaY > 0 && window.scrollY <= section!.offsetTop + 2) engageLock()
        }

        const onWheel = (e: WheelEvent) => {
            lockOnFirstGesture(e.deltaY)
            if (consume(e.deltaY)) e.preventDefault()
        }

        function stopElan() {
            if (elanId) cancelAnimationFrame(elanId)
            elanId = 0
        }

        const onTouchStart = (e: TouchEvent) => {
            stopElan()
            touchY = e.touches[0]?.clientY ?? 0
            derniereTouche = e.timeStamp
            vitesse = 0
            cibleDebut = target
        }

        const onTouchMove = (e: TouchEvent) => {
            const y = e.touches[0]?.clientY ?? touchY
            const deltaY = touchY - y
            touchY = y
            const dt = Math.max(1, e.timeStamp - derniereTouche)
            derniereTouche = e.timeStamp
            vitesse = 0.75 * (deltaY / dt) + 0.25 * vitesse
            lockOnFirstGesture(deltaY)
            if (consume(deltaY * GAIN_TACTILE)) e.preventDefault()
        }

        /**
         * Au lâcher du doigt, le film se cale sur l'étape la plus logique, comme
         * des stories : un geste vif mène à l'étape suivante (ou précédente),
         * un glissement lent se pose sur l'étape la plus proche.
         */
        const onTouchEnd = (e: TouchEvent) => {
            if (!tactile || !locked || pausedRef.current) return
            const etapes = [
                0,
                ...chaptersRef.current.map((c) => ((c.from + c.to) / 2) * scrubShare),
                ((taglineFrom + 1) / 2) * scrubShare,
                1,
            ].sort((a, b) => a - b)
            const vif = e.timeStamp - derniereTouche < 120 && Math.abs(vitesse) > 0.25
            let dest: number
            if (vif && vitesse > 0) dest = etapes.find((x) => x > cibleDebut + 0.005) ?? 1
            else if (vif && vitesse < 0) dest = [...etapes].reverse().find((x) => x < cibleDebut - 0.005) ?? 0
            else dest = etapes.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a))
            target = clamp(dest, 0, 1)
            if (target > 0.001) moved = true
        }

        const onKeyDown = (e: KeyboardEvent) => {
            const step = KEY_STEPS[e.key]
            if (step === undefined) return
            lockOnFirstGesture(step)
            if (consume(step)) e.preventDefault()
        }

        const onScroll = () => {
            if (locked || !released) return
            const y = window.scrollY
            const climbing = y < lastY
            lastY = y
            if (climbing && y <= section!.offsetTop) {
                target = shown = 1
                paint(1)
                engageLock()
            }
        }

        const onLoadedData = () => {
            duration = video!.duration || 0
            setReady(true)
            if (reduceMotion) {
                target = shown = 1
                moved = true
                paint(1)
            }
        }

        if (video) {
            video.addEventListener("loadeddata", onLoadedData)
            video.addEventListener("seeked", onSeeked)
            if (video.readyState >= 2) onLoadedData()
        }
        if (canvas) {
            tailleCanvas()
            window.addEventListener("resize", tailleCanvas)
            chargerImages()
            if (reduceMotion) {
                target = shown = 1
                moved = true
            }
        }

        if (!reduceMotion) {
            if (window.scrollY <= section.offsetTop + 1) engageLock()
            // Après une navigation, la remise en haut de page arrive juste après le
            // montage : on revérifie une fois l'écran repeint.
            rafId = requestAnimationFrame(() => {
                rafId = requestAnimationFrame(() => {
                    if (!locked && window.scrollY <= section!.offsetTop + 1) engageLock()
                    lastY = window.scrollY
                    rafId = requestAnimationFrame(frame)
                })
            })

            window.addEventListener("wheel", onWheel, { passive: false })
            window.addEventListener("touchstart", onTouchStart, { passive: true })
            window.addEventListener("touchmove", onTouchMove, { passive: false })
            window.addEventListener("touchend", onTouchEnd, { passive: true })
            window.addEventListener("keydown", onKeyDown)
            window.addEventListener("scroll", onScroll, { passive: true })

            function frame() {
                shown += (target - shown) * LISSAGE
                if (Math.abs(target - shown) < 0.0002) shown = target
                // au repos, inutile de tout redessiner à chaque image
                if (shown !== dernierPeint || (seq && dernierIndex === -1)) {
                    paint(shown)
                    dernierPeint = shown
                }
                rafId = requestAnimationFrame(frame)
            }
        }

        return () => {
            video?.removeEventListener("loadeddata", onLoadedData)
            video?.removeEventListener("seeked", onSeeked)
            window.removeEventListener("resize", tailleCanvas)
            window.removeEventListener("wheel", onWheel)
            window.removeEventListener("touchstart", onTouchStart)
            window.removeEventListener("touchmove", onTouchMove)
            window.removeEventListener("touchend", onTouchEnd)
            stopElan()
            window.removeEventListener("keydown", onKeyDown)
            window.removeEventListener("scroll", onScroll)
            cancelAnimationFrame(rafId)
            releaseLock()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [scrubDistance, holdDistance, titleOut, taglineFrom])

    return (
        <div
            ref={sectionRef}
            className={cn("relative h-[100dvh] w-full overflow-hidden", className)}
            style={{ background: palette.backdrop, ...style }}
        >
            {modeImages ? (
                <>
                    {/* image de départ affichée pendant le chargement de la suite */}
                    {framesMobile && (
                        <img
                            src={framesMobile.src(0)}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 h-full w-full object-cover"
                            style={{ opacity: ready ? 0 : 1, transition: "opacity 0.4s ease" }}
                        />
                    )}
                    <canvas
                        ref={canvasRef}
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full"
                        style={{ opacity: ready ? 1 : 0, transformOrigin: "center center", willChange: "transform", transition: "opacity 0.4s ease" }}
                    />
                </>
            ) : (
                <video
                    ref={videoRef}
                    src={src}
                    poster={posterSrc}
                    muted
                    playsInline
                    preload="auto"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{
                        opacity: ready ? 1 : 0,
                        transformOrigin: "center center",
                        willChange: "transform",
                        transition: "opacity 0.6s ease",
                    }}
                />
            )}

            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "linear-gradient(180deg, rgba(5,7,13,0.38), rgba(5,7,13,0) 30%, rgba(5,7,13,0.15) 70%, rgba(5,7,13,0.58))",
                }}
            />

            <div
                ref={scrimRef}
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse 62% 44% at 50% 50%, rgba(5,7,13,0.68), rgba(5,7,13,0) 72%)",
                }}
            />

            <div
                ref={titleRef}
                className="pointer-events-none absolute inset-0 flex items-center justify-center px-[6%] text-center"
            >
                <h1
                    className="inline-block font-bold leading-none tracking-[-0.02em]"
                    style={{
                        fontFamily: SANS,
                        fontSize: "clamp(34px, 7vw, 104px)",
                        color: palette.text,
                        textShadow: "0 4px 30px rgba(0,0,0,0.55)",
                        willChange: "transform, filter, opacity",
                    }}
                >
                    {title}
                </h1>
            </div>

            {tagline ? (
                <div
                    ref={taglineRef}
                    className="pointer-events-none absolute inset-0 flex items-center justify-center px-[8%] text-center opacity-0"
                >
                    <div
                        className="font-semibold tracking-[-0.01em]"
                        style={{
                            fontFamily: SANS,
                            fontSize: "clamp(20px, 3.4vw, 40px)",
                            lineHeight: 1.2,
                            color: palette.text,
                            textShadow: "0 4px 24px rgba(0,0,0,0.6)",
                        }}
                    >
                        {tagline}
                    </div>
                </div>
            ) : null}

            {chapters.map((c, i) => (
                <div
                    key={c.id}
                    className={cn(
                        "pointer-events-none absolute z-[3]",
                        c.align === "full" && "inset-0",
                        c.align === "right" &&
                            "inset-x-4 bottom-24 sm:inset-x-auto sm:bottom-auto sm:right-[6vw] sm:top-1/2 sm:w-[min(460px,42vw)] sm:-translate-y-1/2",
                        (!c.align || c.align === "left") &&
                            "inset-x-4 bottom-24 sm:inset-x-auto sm:bottom-auto sm:left-[6vw] sm:top-1/2 sm:w-[min(460px,42vw)] sm:-translate-y-1/2",
                    )}
                >
                    <div
                        ref={(el) => (chapterRefs.current[i] = el)}
                        className={cn(c.align === "full" && "h-full w-full")}
                        style={{ opacity: 0, visibility: "hidden", willChange: "opacity, transform" }}
                        aria-hidden={active !== i}
                    >
                        {c.content}
                    </div>
                </div>
            ))}

            {chapters.length > 0 && (
                <nav
                    className="absolute left-1/2 z-[5] flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-black/35 p-1 backdrop-blur-md"
                    aria-label="Étapes"
                    style={{ fontFamily: SANS, bottom: "calc(16px + env(safe-area-inset-bottom, 0px))" }}
                >
                    {chapters.map((c, i) => (
                        <button
                            key={c.id}
                            type="button"
                            onClick={() => jumpRef.current((c.from + c.to) / 2)}
                            className={cn(
                                "flex min-h-[40px] min-w-[40px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-all",
                                active === i ? "bg-white text-[#04090f]" : "text-white/70 hover:text-white",
                            )}
                        >
                            <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                            <span className={cn("hidden md:inline", active === i && "inline")}>{c.label}</span>
                        </button>
                    ))}
                                    <button
                        type="button"
                        onClick={() => releaseRef.current()}
                        className="ml-1 flex min-h-[40px] items-center rounded-full border-l border-white/15 px-3 text-xs font-medium text-white/80 md:hidden"
                    >
                        {skipLabel.replace(" l'intro", "")}
                    </button>
                </nav>
            )}

            <div
                ref={hintRef}
                className="pointer-events-none absolute bottom-[clamp(64px,10vh,96px)] left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 transition-opacity duration-[400ms]"
                style={{
                    color: palette.muted,
                    fontFamily: SANS,
                    fontSize: "clamp(10px, 1.4vw, 12px)",
                    fontWeight: 600,
                    letterSpacing: "0.3em",
                }}
            >
                <span>{scrollHint}</span>
                <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden="true" style={{ animation: "airlock-bounce 1.6s ease-in-out infinite" }}>
                    <style>{`
                        @keyframes airlock-bounce {
                            0%, 100% { transform: translateY(0); opacity: 0.5; }
                            50% { transform: translateY(5px); opacity: 1; }
                        }
                        @media (prefers-reduced-motion: reduce) {
                            [style*="airlock-bounce"] { animation: none !important; }
                        }
                    `}</style>
                    <path
                        d="M7 1 L7 17 M2 12 L7 17 L12 12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

            <button
                type="button"
                onClick={() => releaseRef.current()}
                className="absolute right-4 top-24 z-10 hidden rounded-full md:block sm:right-6 border border-white/20 px-4 py-2 text-xs font-semibold opacity-70 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ fontFamily: SANS, color: palette.text, background: "rgba(5,7,13,0.55)", letterSpacing: "0.08em" }}
            >
                {skipLabel}
            </button>

            <div className="absolute inset-x-0 bottom-0 h-0.5" style={{ background: "rgba(255,255,255,0.12)" }}>
                <div
                    ref={barRef}
                    className="h-full w-full origin-left"
                    style={{ background: palette.bar, transform: "scaleX(0)" }}
                />
            </div>

            {signature ? (
                <span
                    className="absolute bottom-[clamp(10px,2vw,18px)] left-[clamp(12px,2.5vw,24px)] z-[2] font-medium"
                    style={{ fontFamily: SANS, fontSize: "clamp(11px, 1.4vw, 13px)", color: palette.muted }}
                >
                    par{" "}
                    <a href={signature.url} target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }}>
                        {signature.name}
                    </a>
                </span>
            ) : null}
        </div>
    )
}
