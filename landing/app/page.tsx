"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useLocale } from "@/lib/i18n/LocaleContext"
import type { Locale } from "@/lib/i18n/translations"
import { BRAND_NAME } from "@/lib/brand"
import { cn } from "@/lib/utils"
import {
    MessageSquare, BookOpen, Users, BarChart2, Activity, ShieldCheck,
    Lock, Headset, Headphones, Menu, X,
} from "lucide-react"

const DEMO_MAILTO = "mailto:contact@tiqia.fr?subject=Demande%20de%20d%C3%A9mo"

const ICON = { className: "h-[18px] w-[18px] text-[var(--l-ink-3)]", strokeWidth: 1.5 }
const FEATURE_ICONS = [MessageSquare, BookOpen, Users, BarChart2, Activity, ShieldCheck]
const ENTERPRISE_ICONS = [Lock, Users, Headset]

function Bubble({ side, tone, meta, children }: { side: "left" | "right"; tone: "customer" | "ai" | "agent"; meta: string; children: React.ReactNode }) {
    const surface = {
        customer: "bg-[var(--l-ink-1)] text-white",
        ai: "bg-[var(--l-card)] border border-[var(--l-line)] text-[var(--l-ink-1)]",
        agent: "bg-[var(--l-raised)] text-[var(--l-ink-1)]",
    }[tone]
    return (
        <div className={`flex flex-col ${side === "right" ? "items-end" : "items-start"}`}>
            <p className={`max-w-[85%] sm:max-w-[400px] rounded-[12px] px-4 py-3 text-[14px] leading-[22px] ${surface}`}>{children}</p>
            <span className="mt-1 px-1 l-mono text-[11px] text-[var(--l-ink-3)]">{meta}</span>
        </div>
    )
}

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--l-bg)]"
const btnBase = `inline-flex items-center justify-center whitespace-nowrap rounded-[8px] font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[var(--l-ease)] active:scale-[0.98] ${focusRing}`
const btnPrimary = `${btnBase} bg-brand text-white hover:bg-[var(--l-brand-hover)]`
const btnSecondary = `${btnBase} bg-[var(--l-card)] text-[var(--l-ink-1)] border border-[var(--l-line)] hover:bg-[var(--l-raised)]`
const navLink = "text-[var(--l-ink-2)] hover:text-[var(--l-ink-1)] transition-colors duration-150"

const LOCALES: { value: Locale; short: string; label: string }[] = [
    { value: "fr", short: "FR", label: "Français" },
    { value: "en", short: "EN", label: "English" },
]

function LocaleSwitch({ className }: { className?: string }) {
    const { locale, setLocale } = useLocale()
    return (
        <div className={cn("items-center gap-1 text-[13px]", className)}>
            {LOCALES.map(({ value, short, label }) => (
                <button
                    key={value}
                    type="button"
                    aria-label={label}
                    aria-pressed={locale === value}
                    onClick={() => setLocale(value)}
                    className={cn(
                        "h-8 px-2 rounded-[6px] transition-colors duration-150",
                        focusRing,
                        locale === value
                            ? "text-[var(--l-ink-1)] font-medium"
                            : "text-[var(--l-ink-3)] hover:text-[var(--l-ink-1)]"
                    )}
                >
                    {short}
                </button>
            ))}
        </div>
    )
}

export default function LandingPage() {
    const { messages: t } = useLocale()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const h = t.landing.hero
    const anchors = [
        { href: "#features", label: t.landing.nav.features },
        { href: "#how", label: t.landing.nav.how },
        { href: "#entreprises", label: t.landing.nav.entreprises },
    ]

    return (
        <div className="landing force-light min-h-screen flex flex-col">

            {/* Navigation */}
            <header className="sticky top-0 z-50 border-b border-[var(--l-line)] bg-[var(--l-bg)]/90 backdrop-blur-sm">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8 h-16 flex items-center justify-between gap-6">
                    <Link href="/" className={`rounded-[6px] ${focusRing}`}>
                        <Image src="/logo-Tiqia-noir.png" alt={BRAND_NAME} width={77} height={32} className="h-7 w-auto" priority />
                    </Link>
                    <nav className="hidden md:flex items-center gap-8 text-[14px]">
                        {anchors.map((a) => (
                            <a key={a.href} href={a.href} className={navLink}>{a.label}</a>
                        ))}
                    </nav>
                    <div className="flex items-center gap-3">
                        {/* Langue : ici à partir de md, dans le tiroir en dessous, jamais les deux. */}
                        <LocaleSwitch className="hidden md:flex" />
                        {/* 44px sous md (seuil tactile), libellé court sous sm pour tenir à 320px. */}
                        <Link href={DEMO_MAILTO} className={`${btnPrimary} h-11 md:h-9 px-4 text-[14px]`}>
                            <span className="sm:hidden">{t.landing.nav.tryFreeShort}</span>
                            <span className="hidden sm:inline">{t.landing.nav.tryFree}</span>
                        </Link>
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen((v) => !v)}
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-menu"
                            aria-label={mobileMenuOpen ? t.landing.nav.closeMenu : t.landing.nav.openMenu}
                            className={`md:hidden inline-flex items-center justify-center h-11 w-11 rounded-[8px] text-[var(--l-ink-2)] hover:bg-[var(--l-raised)] transition-colors duration-150 ${focusRing}`}
                        >
                            {mobileMenuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
                        </button>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <div id="mobile-menu" className="md:hidden border-t border-[var(--l-line)] bg-[var(--l-bg)] px-6 py-4">
                        <nav className="flex flex-col text-[15px]">
                            {anchors.map((a) => (
                                <a key={a.href} href={a.href} onClick={() => setMobileMenuOpen(false)} className={`${navLink} py-2`}>{a.label}</a>
                            ))}
                        </nav>
                        <div className="mt-3 pt-3 border-t border-[var(--l-line)]">
                            <LocaleSwitch className="flex -ml-2" />
                        </div>
                    </div>
                )}
            </header>

            {/* Hero */}
            <section className="px-6 md:px-8 pt-16 pb-16 lg:pt-24 lg:pb-24">
                <div className="max-w-[1200px] mx-auto grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-16 items-center">
                    <div className="l-rise">
                        <h1 className="text-[40px] leading-[1.08] lg:text-[56px] lg:leading-[1.04] font-medium tracking-[-0.03em] text-[var(--l-ink-1)]">
                            {h.title}
                        </h1>
                        <p className="mt-6 max-w-[36rem] text-[18px] leading-[28px] text-[var(--l-ink-2)]">
                            {h.subtitle}
                        </p>
                        <div className="mt-10 flex flex-col sm:flex-row gap-3">
                            <Link href={DEMO_MAILTO} className={`${btnPrimary} h-12 px-5 text-[15px]`}>
                                {h.ctaPrimary}
                            </Link>
                            <a href="#demo" className={`${btnSecondary} h-12 px-5 text-[15px]`}>
                                {h.ctaSecondary}
                            </a>
                        </div>
                    </div>

                    {/* Aperçu fidèle au chat réel (app/(chat)/ai-assistant) : session transférée,
                        l'agent SAV a répondu. Pas d'élément que le produit n'affiche pas. */}
                    <div className="l-rise [animation-delay:60ms]" aria-hidden="true">
                        <div className="rounded-[16px] bg-[var(--l-card)] border border-[var(--l-line)] shadow-[0_8px_24px_rgba(10,24,50,0.06)] overflow-hidden">
                            <div className="h-16 px-5 flex items-center gap-3 border-b border-[var(--l-line)]">
                                <span className="h-9 w-9 shrink-0 rounded-full bg-[var(--l-raised)] text-[12px] font-medium text-[var(--l-ink-2)] flex items-center justify-center">ML</span>
                                <div>
                                    <p className="text-[14px] font-medium text-[var(--l-ink-1)]">
                                        {h.previewCustomer} <span className="l-mono ml-1 text-[12px] font-normal text-[var(--l-ink-3)]">{h.previewSession}</span>
                                    </p>
                                    <p className="mt-0.5 flex items-center gap-2 text-[12px] text-[var(--l-ink-2)]">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#d97706]" />
                                        {h.previewStatus}
                                    </p>
                                </div>
                            </div>

                            <div className="bg-[var(--l-bg)] px-6 py-6 space-y-5">
                                <Bubble side="right" tone="customer" meta={`${h.previewCustomer} · 14:32`}>{h.previewQuestion}</Bubble>
                                <Bubble side="left" tone="ai" meta={`${h.previewAiLabel} · 14:32`}>{h.previewAnswer}</Bubble>
                                <Bubble side="right" tone="customer" meta={`${h.previewCustomer} · 14:34`}>{h.previewFollowUp}</Bubble>
                                <Bubble side="left" tone="agent" meta={`${h.previewAgentLabel} · 14:41`}>{h.previewAgentReply}</Bubble>
                            </div>

                            <div className="border-t border-[var(--l-line)]">
                                <p className="px-5 py-3 flex items-center gap-2 text-[13px] text-[var(--l-ink-2)] border-b border-[var(--l-line)]">
                                    <Headphones className="h-4 w-4 text-[var(--l-ink-3)]" strokeWidth={1.5} />
                                    {h.previewBanner}
                                </p>
                                <div className="p-4">
                                    <div className="h-11 rounded-[10px] border border-[var(--l-line)] bg-[var(--l-bg)] px-4 flex items-center text-[14px] text-[var(--l-ink-3)]">
                                        {h.previewPlaceholder}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Démo vidéo */}
            <section id="demo" className="px-6 md:px-8 pb-20 lg:pb-28 scroll-mt-20">
                <div className="max-w-[1200px] mx-auto">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-t border-[var(--l-line)] pt-8">
                        <h2 className="text-[20px] leading-[28px] font-medium">{t.landing.demo.title}</h2>
                        <p className="text-[14px] text-[var(--l-ink-3)]">{t.landing.demo.subtitle}</p>
                    </div>
                    <div className="mt-6 rounded-[16px] border border-[var(--l-line)] bg-[var(--l-ink-1)] overflow-hidden">
                        <video
                            className="block w-full aspect-video"
                            controls
                            preload="none"
                            poster="/tiqia-vsl-poster.jpg"
                            playsInline
                        >
                            <source src="/tiqia-vsl.mp4" type="video/mp4" />
                        </video>
                    </div>
                </div>
            </section>

            {/* Faits */}
            <section className="px-6 md:px-8 pb-20 lg:pb-28">
                <dl className="max-w-[1200px] mx-auto pt-8 border-t border-[var(--l-line)] grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6">
                    {t.landing.facts.map((f) => (
                        <div key={f.label}>
                            <dt className="text-[20px] leading-[28px] font-medium text-[var(--l-ink-1)]">{f.value}</dt>
                            <dd className="mt-1 text-[13px] leading-[20px] text-[var(--l-ink-3)]">{f.label}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            {/* Fonctionnalités */}
            <section id="features" className="px-6 md:px-8 py-20 lg:py-28 bg-[var(--l-card)] border-y border-[var(--l-line)] scroll-mt-16">
                <div className="max-w-[1200px] mx-auto grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-12 lg:gap-16">
                    <div className="lg:sticky lg:top-24 lg:self-start">
                        <h2 className="text-[28px] leading-[1.15] lg:text-[32px] font-medium tracking-[-0.02em]">{t.landing.features.title}</h2>
                        <p className="mt-4 text-[16px] leading-[26px] text-[var(--l-ink-2)]">{t.landing.features.subtitle}</p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
                        {t.landing.features.items.map((f, i) => {
                            const Icon = FEATURE_ICONS[i]
                            return (
                                <div key={f.title} className="border-t border-[var(--l-line)] pt-6">
                                    <Icon {...ICON} />
                                    <h3 className="mt-4 text-[15px] leading-[22px] font-medium">{f.title}</h3>
                                    <p className="mt-2 text-[14px] leading-[22px] text-[var(--l-ink-2)]">{f.desc}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Comment ça marche */}
            <section id="how" className="px-6 md:px-8 py-20 lg:py-28 scroll-mt-16">
                <div className="max-w-[1200px] mx-auto">
                    <h2 className="text-[28px] leading-[1.15] lg:text-[32px] font-medium tracking-[-0.02em]">{t.landing.how.title}</h2>
                    <p className="mt-4 text-[16px] leading-[26px] text-[var(--l-ink-2)]">{t.landing.how.subtitle}</p>
                    <ol className="mt-12 grid md:grid-cols-3 gap-10 md:gap-8">
                        {t.landing.how.steps.map((s, i, all) => (
                            <li key={s.title}>
                                <div className="flex items-center gap-3">
                                    <span className="l-mono text-[12px] text-[var(--l-ink-3)]">{String(i + 1).padStart(2, "0")}</span>
                                    {i < all.length - 1 && <span className="hidden md:block flex-1 h-px bg-[var(--l-line)]" />}
                                </div>
                                <h3 className="mt-4 text-[16px] leading-[24px] font-medium">{s.title}</h3>
                                <p className="mt-2 max-w-[22rem] text-[14px] leading-[22px] text-[var(--l-ink-2)]">{s.desc}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Entreprises */}
            <section id="entreprises" className="px-6 md:px-8 pb-20 lg:pb-28 scroll-mt-16">
                <div className="max-w-[1200px] mx-auto">
                    <h2 className="text-[28px] leading-[1.15] lg:text-[32px] font-medium tracking-[-0.02em]">{t.landing.enterprise.title}</h2>
                    <p className="mt-4 text-[16px] leading-[26px] text-[var(--l-ink-2)]">{t.landing.enterprise.subtitle}</p>
                    <div className="mt-12 grid md:grid-cols-3 rounded-[16px] border border-[var(--l-line)] bg-[var(--l-card)] divide-y md:divide-y-0 md:divide-x divide-[var(--l-line)]">
                        {t.landing.enterprise.items.map((f, i) => {
                            const Icon = ENTERPRISE_ICONS[i]
                            return (
                                <div key={f.title} className="p-8">
                                    <Icon {...ICON} />
                                    <h3 className="mt-4 text-[15px] leading-[22px] font-medium">{f.title}</h3>
                                    <p className="mt-2 text-[14px] leading-[22px] text-[var(--l-ink-2)]">{f.desc}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Appel final */}
            <section className="px-6 md:px-8 pb-20 lg:pb-28">
                <div className="max-w-[1200px] mx-auto rounded-[20px] bg-[var(--l-ink-1)] px-8 py-12 md:px-12 md:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="max-w-[40rem]">
                        <h2 className="text-[28px] leading-[1.15] lg:text-[32px] font-medium tracking-[-0.02em] text-[#eef0f5]">{t.landing.cta.title}</h2>
                        <p className="mt-4 text-[16px] leading-[26px] text-[#a3a9b8]">{t.landing.cta.subtitle}</p>
                    </div>
                    <Link href={DEMO_MAILTO} className={`${btnBase} shrink-0 self-start lg:self-auto h-12 px-5 text-[15px] bg-[#eef0f5] text-[var(--l-ink-1)] hover:bg-white focus-visible:ring-offset-[var(--l-ink-1)]`}>
                        {t.landing.cta.primary}
                    </Link>
                </div>
            </section>

            {/* Pied de page */}
            <footer className="mt-auto border-t border-[var(--l-line)] px-6 md:px-8 py-8">
                <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 text-[13px] text-[var(--l-ink-3)]">
                    <div className="flex items-center gap-4">
                        <Link href="/" className={`rounded-[6px] ${focusRing}`}>
                            <Image src="/logo-Tiqia-noir.png" alt={BRAND_NAME} width={58} height={24} className="h-5 w-auto" />
                        </Link>
                        <span>{t.landing.footer.tagline}</span>
                    </div>
                    <nav className="flex items-center gap-4">
                        <Link href="/mentions-legales" className={navLink}>{t.landing.footer.legal}</Link>
                        <Link href="/politique-confidentialite" className={navLink}>{t.landing.footer.privacy}</Link>
                        <Link href="/cgv" className={navLink}>{t.landing.footer.cgv}</Link>
                    </nav>
                </div>
            </footer>
        </div>
    )
}
