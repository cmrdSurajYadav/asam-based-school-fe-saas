import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';

const playfair = Playfair_Display({
    subsets: ['latin'],
    weight: ['500', '600', '700', '800'],
    style: ['normal', 'italic'],
    variable: '--font-site-display',
    display: 'swap'
});

const jakarta = Plus_Jakarta_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800'],
    variable: '--font-site-sans',
    display: 'swap'
});

const SITE_CSS = `
    html { scroll-behavior: smooth; }

    .site-root {
        --site-primary: #015889;
        --site-accent: #F59E0B;
        --cfac-blue: #015889;
        --cfac-amber: #F59E0B;
        --site-ivory: #FAF8F5;
        --site-mist: #F3F7FC;
        --site-ink: #0F172A;
        --site-body: #334155;
        --site-muted: #64748B;
        --site-line: rgba(15, 23, 42, 0.08);
        color: var(--site-ink);
        background: #ffffff;
    }
    .site-root [id] { scroll-margin-top: 92px; }

    .font-site-sans { font-family: var(--font-site-sans), ui-sans-serif, system-ui, sans-serif; }
    .font-site-display { font-family: var(--font-site-display), ui-serif, Georgia, serif; }

    /* Surfaces */
    .site-paper { background-color: var(--site-ivory); }
    .site-mist { background-color: var(--site-mist); }
    .site-hairline { border-color: var(--site-line); }
    .site-ink { color: var(--site-ink); }
    .site-body { color: var(--site-body); }
    .site-muted { color: var(--site-muted); }

    /* School-driven accent utilities */
    .site-primary-bg { background-color: var(--site-primary); color: #ffffff; }
    .site-primary-bg:hover { background-color: color-mix(in srgb, var(--site-primary) 88%, black); }
    .site-primary-text { color: var(--site-primary); }
    .site-primary-soft { background-color: color-mix(in srgb, var(--site-primary) 9%, white); }
    .site-primary-tint { background-color: color-mix(in srgb, var(--site-primary) 16%, white); }
    .site-primary-border { border-color: color-mix(in srgb, var(--site-primary) 32%, white); }
    .site-primary-outline {
        color: var(--site-primary);
        border: 1.5px solid color-mix(in srgb, var(--site-primary) 40%, white);
        background: #ffffff;
    }
    .site-primary-outline:hover { background-color: color-mix(in srgb, var(--site-primary) 7%, white); }
    .site-accent-bg { background-color: var(--site-accent); color: #0F172A; }
    .site-cfac-text { color: var(--cfac-blue); }
    .site-cfac-soft { background-color: color-mix(in srgb, var(--cfac-blue) 8%, white); }

    /* Sunlit hero wash: watercolor accents, never dark */
    .site-hero-wash {
        background:
            radial-gradient(58% 68% at 6% 0%, color-mix(in srgb, var(--site-primary) 16%, transparent) 0%, transparent 70%),
            radial-gradient(48% 58% at 98% 8%, color-mix(in srgb, var(--site-accent) 20%, transparent) 0%, transparent 70%),
            radial-gradient(45% 55% at 85% 100%, color-mix(in srgb, var(--cfac-blue) 12%, transparent) 0%, transparent 70%),
            linear-gradient(180deg, #ffffff 0%, #FAF8F5 100%);
    }

    /* Subtle fine-art studio paper dot texture */
    .site-atelier-dots {
        background-image: radial-gradient(color-mix(in srgb, var(--site-primary) 12%, #0F172A) 0.85px, transparent 0.85px);
        background-size: 22px 22px;
    }

    /* Elevated primary CTA glow */
    .site-primary-glow {
        box-shadow: 0 10px 26px -10px color-mix(in srgb, var(--site-primary) 55%, transparent);
    }
    .site-primary-glow:hover {
        box-shadow: 0 14px 30px -10px color-mix(in srgb, var(--site-primary) 65%, transparent);
    }

    /* Museum mat + arch frame */
    .site-arch { border-radius: 999px 999px 28px 28px; }
    .site-matte {
        background: #ffffff;
        border: 1px solid var(--site-line);
        box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 22px 46px -24px rgba(15, 23, 42, 0.22);
        transition: box-shadow .3s cubic-bezier(0.16, 1, 0.3, 1), border-color .3s ease;
    }
    .site-card {
        background: #ffffff;
        border: 1px solid var(--site-line);
        box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
        transition: box-shadow .32s cubic-bezier(0.16, 1, 0.3, 1), transform .32s cubic-bezier(0.16, 1, 0.3, 1), border-color .32s ease;
    }
    .site-card:hover {
        border-color: color-mix(in srgb, var(--site-primary) 26%, white);
        box-shadow: 0 18px 36px -20px rgba(15, 23, 42, 0.2), 0 4px 12px -4px color-mix(in srgb, var(--site-primary) 12%, transparent);
        transform: translateY(-3px);
    }
    .site-card:active { transform: translateY(-1px) scale(0.995); }

    /* Interactive button sheen */
    .site-btn-sheen {
        position: relative;
        overflow: hidden;
    }
    .site-btn-sheen::after {
        content: "";
        position: absolute;
        inset: 0;
        transform: translateX(-100%);
        background: linear-gradient(105deg, transparent 20%, rgba(255, 255, 255, 0.26) 50%, transparent 80%);
        transition: transform .65s cubic-bezier(0.16, 1, 0.3, 1);
        pointer-events: none;
    }
    .site-btn-sheen:hover::after { transform: translateX(100%); }

    /* Hide scrollbar while keeping horizontal swipe on mobile */
    .site-no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    .site-no-scrollbar::-webkit-scrollbar { display: none; }

    /* Focus ring that works on light surfaces */
    .site-root :focus-visible { outline: 2px solid var(--site-primary); outline-offset: 2px; }

    /* Motion */
    @keyframes siteRise {
        0% { opacity: 0; transform: translateY(14px); }
        100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes siteLive {
        0% { box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.55); }
        70% { box-shadow: 0 0 0 7px rgba(22, 163, 74, 0); }
        100% { box-shadow: 0 0 0 0 rgba(22, 163, 74, 0); }
    }
    @keyframes siteAmbientDrift {
        0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
        50% { transform: translate3d(0, -10px, 0) scale(1.03); }
    }
    .site-rise { animation: siteRise .7s cubic-bezier(0.16, 1, 0.3, 1) both; }
    .site-rise-2 { animation: siteRise .8s cubic-bezier(0.16, 1, 0.3, 1) .12s both; }
    .site-rise-3 { animation: siteRise .9s cubic-bezier(0.16, 1, 0.3, 1) .24s both; }
    .site-live-dot { animation: siteLive 2s ease-out infinite; }
    .site-ambient-drift { animation: siteAmbientDrift 9s ease-in-out infinite; }

    @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto; }
        .site-rise, .site-rise-2, .site-rise-3, .site-live-dot, .site-ambient-drift { animation: none; }
        .site-card, .site-card:hover, .site-card:active, .site-matte { transition: none; transform: none; }
        .site-btn-sheen::after { display: none; }
    }

    /* Admission receipt printing */
    @media print {
        body * { visibility: hidden !important; }
        .site-print-area, .site-print-area * { visibility: visible !important; }
        .site-print-area { position: absolute; left: 0; top: 0; width: 100%; box-shadow: none !important; border: none !important; }
        .site-no-print { display: none !important; }
    }
`;

export default function SchoolSiteLayout({ children }) {
    return (
        <div className={`${playfair.variable} ${jakarta.variable} site-root font-site-sans min-h-screen overflow-x-clip`}>
            <style dangerouslySetInnerHTML={{ __html: SITE_CSS }} />
            {children}
        </div>
    );
}
