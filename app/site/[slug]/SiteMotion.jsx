"use client";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import {
    Menu, X, Phone, MessageCircle, ChevronRight, ChevronLeft, Award, ZoomIn,
    LogIn, GraduationCap, Smartphone, ArrowRight
} from 'lucide-react';
import AdmissionModal from './AdmissionModal';
import { SITE_LINKS } from './courseHelpers';

/* ------------------------------------------------------------------ */
/*  Admission context: any "Admission Open" CTA opens the modal        */
/* ------------------------------------------------------------------ */

const AdmissionContext = createContext(null);

export function useAdmission() {
    return useContext(AdmissionContext);
}

export function AdmissionProvider({ school, courses, logoSrc, children }) {
    const [open, setOpen] = useState(false);
    const [course, setCourse] = useState('');

    const openAdmission = useCallback((rawCourse) => {
        setCourse(typeof rawCourse === 'string' ? rawCourse : '');
        setOpen(true);
    }, []);
    const close = useCallback(() => setOpen(false), []);
    const value = useMemo(() => ({ open: openAdmission }), [openAdmission]);

    return (
        <AdmissionContext.Provider value={value}>
            {children}
            <AdmissionModal
                open={open}
                onClose={close}
                initialCourse={course}
                school={school}
                courses={courses}
                logoSrc={logoSrc}
            />
        </AdmissionContext.Provider>
    );
}

export function AdmissionButton({ course, className = '', children, fallbackHref = '#admissions', onBeforeOpen }) {
    const ctx = useAdmission();
    if (!ctx) {
        return <a href={fallbackHref} className={className}>{children}</a>;
    }
    return (
        <button
            type="button"
            onClick={() => { if (onBeforeOpen) onBeforeOpen(); ctx.open(course); }}
            className={className}
        >
            {children}
        </button>
    );
}

export function LiveDot({ className = '' }) {
    return <span aria-hidden="true" className={`site-live-dot inline-block h-2 w-2 rounded-full bg-green-600 ${className}`} />;
}

/* ------------------------------------------------------------------ */
/*  Scroll progress + Reveal + Float + Hover wrappers                  */
/* ------------------------------------------------------------------ */

export function ScrollProgressBar() {
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

    if (reduce) return null;
    return (
        <motion.div
            aria-hidden="true"
            style={{
                scaleX,
                transformOrigin: '0% 50%',
                background: 'linear-gradient(90deg, var(--site-primary) 0%, var(--site-accent) 100%)'
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] opacity-85"
        />
    );
}

export function HeroFloat({ children, className = '', distance = 6, duration = 5.2 }) {
    const reduce = useReducedMotion();
    if (reduce) return <div className={className}>{children}</div>;
    return (
        <motion.div
            animate={{ y: [0, -distance, 0] }}
            transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function Reveal({ children, className = '', delay = 0, direction = 'up' }) {
    const reduce = useReducedMotion();
    if (reduce) return <div className={className}>{children}</div>;

    const offsets = {
        up: { y: 18, x: 0 },
        down: { y: -18, x: 0 },
        left: { x: 20, y: 0 },
        right: { x: -20, y: 0 },
        none: { x: 0, y: 0 }
    };
    const delta = offsets[direction] || offsets.up;

    return (
        <motion.div
            initial={{ opacity: 0, ...delta }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.58, delay, ease: [0.16, 1, 0.3, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function AnimatedCard({ children, className = '' }) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            whileHover={reduce ? undefined : { y: -4 }}
            whileTap={reduce ? undefined : { scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

/* ------------------------------------------------------------------ */
/*  Mobile navigation drawer (below 1024px)                            */
/* ------------------------------------------------------------------ */

export function MobileNavController({
    schoolName, logoSrc, homeHref, navLinks, phone, whatsappHref, showStudentLogin, showFacilities
}) {
    const [open, setOpen] = useState(false);
    const reduce = useReducedMotion();
    const close = () => setOpen(false);

    useEffect(() => {
        if (!open) return undefined;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
        document.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = prevOverflow;
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    return (
        <>
            <button
                type="button"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="site-mobile-drawer"
                onClick={() => setOpen((v) => !v)}
                className="flex h-11 min-h-[44px] w-11 min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition-transform hover:bg-slate-50 active:scale-95 lg:hidden"
            >
                <AnimatePresence mode="wait" initial={false}>
                    {open ? (
                        <motion.span
                            key="close"
                            initial={reduce ? undefined : { rotate: -45, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={reduce ? undefined : { rotate: 45, opacity: 0 }}
                            transition={{ duration: 0.14 }}
                        >
                            <X className="h-5 w-5" />
                        </motion.span>
                    ) : (
                        <motion.span
                            key="open"
                            initial={reduce ? undefined : { rotate: 45, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={reduce ? undefined : { rotate: -45, opacity: 0 }}
                            transition={{ duration: 0.14 }}
                        >
                            <Menu className="h-5 w-5" />
                        </motion.span>
                    )}
                </AnimatePresence>
            </button>

            <AnimatePresence>
                {open && (
                    <>
                        <motion.div
                            aria-hidden="true"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={close}
                            className="fixed inset-0 top-16 z-30 bg-slate-900/20 backdrop-blur-[2px] lg:hidden"
                        />
                        <motion.div
                            id="site-mobile-drawer"
                            initial={reduce ? { opacity: 1 } : { opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute inset-x-0 top-full z-50 max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-slate-200 bg-white px-4 pb-28 pt-4 shadow-[0_24px_40px_-24px_rgba(15,23,42,0.3)] lg:hidden"
                        >
                            <div className="mb-3 flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#FAF8F5] p-3">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1">
                                    {logoSrc ? (
                                        <img src={logoSrc} alt="" className="h-full w-full object-contain" />
                                    ) : (
                                        <span className="site-primary-bg flex h-full w-full items-center justify-center rounded-lg font-site-display font-bold">
                                            {(schoolName || 'S').charAt(0).toUpperCase()}
                                        </span>
                                    )}
                                </span>
                                <span className="h-7 w-px bg-slate-300" aria-hidden="true" />
                                <img src={SITE_LINKS.cfacCrest} alt="" className="h-9 w-9 shrink-0 object-contain" />
                                <p className="min-w-0 text-[11px] font-bold leading-snug text-slate-600">
                                    <span className="block truncate text-slate-900">{schoolName}</span>
                                    <span className="site-cfac-text">CFAC Associated Institution</span>
                                </p>
                            </div>

                            <nav aria-label="Mobile">
                                <ul>
                                    {navLinks.map((item, idx) => (
                                        <motion.li
                                            key={item.href}
                                            initial={reduce ? undefined : { opacity: 0, x: -8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.2, delay: idx * 0.035 }}
                                        >
                                            <a
                                                href={item.href}
                                                onClick={close}
                                                className="flex h-12 items-center justify-between border-b border-slate-100 px-2 text-[15px] font-semibold text-slate-800 transition-colors active:bg-slate-50"
                                            >
                                                {item.label}
                                                <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                                            </a>
                                        </motion.li>
                                    ))}
                                </ul>
                            </nav>

                            {showFacilities && (
                                <a
                                    href={SITE_LINKS.playStore}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F3F7FC] p-3 transition-colors active:bg-slate-100"
                                >
                                    <span className="site-cfac-text flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white">
                                        <Smartphone className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-sm font-bold text-slate-900">My CFAC Student App</span>
                                        <span className="block text-xs text-slate-600">Lesson plans, results &amp; receipts on Google Play</span>
                                    </span>
                                    <ArrowRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                                </a>
                            )}

                            <div className="mt-4 space-y-3">
                                <AdmissionButton
                                    fallbackHref={`${homeHref}#admissions`}
                                    onBeforeOpen={close}
                                    className="site-primary-bg site-btn-sheen flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-bold shadow-sm"
                                >
                                    <LiveDot className="bg-green-300" /> Admission Open &mdash; Apply Now
                                </AdmissionButton>

                                <div className="grid grid-cols-2 gap-3">
                                    {phone && (
                                        <a
                                            href={`tel:${phone}`}
                                            className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white text-sm font-bold text-slate-800 active:scale-95"
                                        >
                                            <Phone className="h-4 w-4" aria-hidden="true" /> Call
                                        </a>
                                    )}
                                    {whatsappHref && (
                                        <a
                                            href={whatsappHref}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 text-sm font-bold text-emerald-800 active:scale-95"
                                        >
                                            <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
                                        </a>
                                    )}
                                </div>

                                {showStudentLogin && (
                                    <a
                                        href={SITE_LINKS.portal}
                                        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white text-sm font-bold text-slate-800 active:scale-95"
                                    >
                                        <LogIn className="h-4 w-4" aria-hidden="true" /> Student Login
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}

/* ------------------------------------------------------------------ */
/*  Sticky mobile bottom dock (below 768px)                            */
/* ------------------------------------------------------------------ */

export function MobileBottomDock({ phone, whatsappHref, showStudentLogin, homeHref }) {
    const reduce = useReducedMotion();
    const contactHref = whatsappHref || (phone ? `tel:${phone}` : '');
    const ContactIcon = whatsappHref ? MessageCircle : Phone;
    const contactLabel = whatsappHref ? 'WhatsApp' : 'Call';

    return (
        <motion.div
            initial={reduce ? undefined : { y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/90 bg-white/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.14)] backdrop-blur-md md:hidden"
        >
            <div className="flex items-stretch gap-2">
                {contactHref && (
                    <a
                        href={contactHref}
                        target={whatsappHref ? '_blank' : undefined}
                        rel={whatsappHref ? 'noreferrer' : undefined}
                        className="flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-slate-700 transition-transform active:scale-95 active:bg-slate-50"
                    >
                        <ContactIcon className="h-4 w-4" aria-hidden="true" />
                        {contactLabel}
                    </a>
                )}
                {showStudentLogin && (
                    <a
                        href={SITE_LINKS.portal}
                        className="flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-slate-700 transition-transform active:scale-95 active:bg-slate-50"
                    >
                        <LogIn className="h-4 w-4" aria-hidden="true" />
                        Student Login
                    </a>
                )}
                <AdmissionButton
                    fallbackHref={`${homeHref}#admissions`}
                    className="site-primary-bg site-btn-sheen flex min-h-[48px] flex-[1.55] items-center justify-center gap-1.5 rounded-xl px-2 text-center text-xs font-bold leading-tight shadow-sm transition-transform active:scale-95 sm:text-sm"
                >
                    <LiveDot className="shrink-0 bg-green-300" /> <span>Admission Open</span>
                </AdmissionButton>
            </div>
        </motion.div>
    );
}

/* ------------------------------------------------------------------ */
/*  Exhibition gallery + lightbox                                      */
/* ------------------------------------------------------------------ */

function StudentAttribution({ item, size = 'sm', compact = false }) {
    if (!item.student_name && !item.class_grade) return null;
    return (
        <div className={`flex flex-wrap items-center gap-1.5 sm:gap-2 ${compact ? 'mt-1.5' : 'mt-2'}`}>
            {item.student_name && (
                <span className="flex min-w-0 items-center gap-1.5">
                    <span
                        className={`site-primary-tint site-primary-text flex shrink-0 items-center justify-center rounded-full font-bold ${
                            size === 'lg' ? 'h-7 w-7 text-xs' : 'h-4 w-4 text-[9px] sm:h-5 sm:w-5 sm:text-[10px]'
                        }`}
                        aria-hidden="true"
                    >
                        {item.student_name.trim().charAt(0).toUpperCase()}
                    </span>
                    <span className={`truncate font-semibold text-slate-700 ${size === 'lg' ? 'text-sm' : 'text-[11px] sm:text-xs'}`}>
                        By {item.student_name}
                    </span>
                </span>
            )}
            {item.class_grade && (
                <span className={`rounded-full border border-slate-200 bg-[#FAF8F5] px-2 py-0.5 font-bold text-slate-600 ${
                    size === 'lg' ? 'text-xs' : 'hidden text-[10px] sm:inline-block'
                }`}>
                    {item.class_grade}
                </span>
            )}
        </div>
    );
}

function ExhibitionLightbox({ items, index, onClose, onNavigate }) {
    const item = index !== null ? items[index] : null;
    const reduce = useReducedMotion();
    const closeRef = useRef(null);

    useEffect(() => {
        if (index === null) return undefined;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const t = setTimeout(() => closeRef.current && closeRef.current.focus(), 30);
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') onNavigate(1);
            if (e.key === 'ArrowLeft') onNavigate(-1);
        };
        document.addEventListener('keydown', onKey);
        return () => {
            clearTimeout(t);
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [index, onClose, onNavigate]);

    return (
        <AnimatePresence>
            {item && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={onClose}
                    role="dialog"
                    aria-modal="true"
                    aria-label={item.title}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-white/85 p-3 backdrop-blur-xl sm:p-6"
                >
                    <motion.div
                        initial={reduce ? { opacity: 1 } : { scale: 0.96, opacity: 0, y: 10 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={reduce ? { opacity: 0 } : { scale: 0.96, opacity: 0, y: 10 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        onClick={(e) => e.stopPropagation()}
                        className="site-matte relative flex max-h-[94svh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl p-3 sm:p-4"
                    >
                        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#FAF8F5]">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={item.id || item.image_url}
                                    drag={items.length > 1 && !reduce ? 'x' : false}
                                    dragConstraints={{ left: 0, right: 0 }}
                                    dragElastic={0.25}
                                    onDragEnd={(_, info) => {
                                        if (info.offset.x < -55) onNavigate(1);
                                        else if (info.offset.x > 55) onNavigate(-1);
                                    }}
                                    initial={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                                    transition={{ duration: 0.22 }}
                                    className="flex w-full items-center justify-center"
                                >
                                    {item.image_url && (
                                        <img
                                            src={item.image_url}
                                            alt={item.title}
                                            className="max-h-[62svh] w-auto max-w-full select-none object-contain"
                                            draggable={false}
                                        />
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            {items.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => onNavigate(-1)}
                                        aria-label="Previous artwork"
                                        className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-sm transition-transform hover:scale-105 hover:bg-white active:scale-95"
                                    >
                                        <ChevronLeft className="h-5 w-5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => onNavigate(1)}
                                        aria-label="Next artwork"
                                        className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-sm transition-transform hover:scale-105 hover:bg-white active:scale-95"
                                    >
                                        <ChevronRight className="h-5 w-5" />
                                    </button>
                                </>
                            )}
                        </div>

                        <div className="flex items-start justify-between gap-4 px-2 pb-1 pt-4">
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="site-primary-soft site-primary-text rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                                        {item.category}
                                    </span>
                                    <span className="text-[11px] font-semibold text-slate-500">{index + 1} / {items.length}</span>
                                </div>
                                <h3 className="mt-2 font-site-display text-xl font-bold text-slate-900 sm:text-2xl">{item.title}</h3>
                                <StudentAttribution item={item} size="lg" />
                            </div>
                            <button
                                ref={closeRef}
                                type="button"
                                onClick={onClose}
                                aria-label="Close preview"
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition-transform hover:bg-slate-50 active:scale-95"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export function ExhibitionGallery({ items }) {
    const reduce = useReducedMotion();
    const hasHof = items.some((i) => i.kind === 'hof');
    const hasCampus = items.some((i) => i.kind === 'campus');
    const showFilters = hasHof && hasCampus;

    const [filter, setFilter] = useState('all');
    const [visible, setVisible] = useState(8);
    const [selected, setSelected] = useState(null);

    const filtered = useMemo(
        () => (filter === 'all' ? items : items.filter((i) => i.kind === filter)),
        [items, filter]
    );
    const shown = filtered.slice(0, visible);

    const navigate = useCallback(
        (dir) => setSelected((cur) => (cur === null ? cur : (cur + dir + filtered.length) % filtered.length)),
        [filtered.length]
    );
    const close = useCallback(() => setSelected(null), []);

    const filters = [
        { id: 'all', label: 'All Showcase' },
        { id: 'hof', label: 'Hall of Fame' },
        { id: 'campus', label: 'Campus Gallery' }
    ];

    return (
        <div>
            {showFilters && (
                <div className="mb-6 flex flex-wrap gap-2 sm:mb-7" role="group" aria-label="Filter showcase">
                    {filters.map((f) => {
                        const active = filter === f.id;
                        return (
                            <button
                                key={f.id}
                                type="button"
                                aria-pressed={active}
                                onClick={() => { setFilter(f.id); setVisible(8); }}
                                className={`relative min-h-[42px] rounded-full border px-4 text-xs font-semibold transition-colors sm:min-h-[44px] sm:px-5 sm:text-sm ${
                                    active
                                        ? 'border-transparent text-white shadow-sm'
                                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                                }`}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="gallery-filter-pill"
                                        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 30 }}
                                        className="site-primary-bg absolute inset-0 rounded-full"
                                    />
                                )}
                                <span className="relative z-10">{f.label}</span>
                            </button>
                        );
                    })}
                </div>
            )}

            <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                {shown.map((item, idx) => (
                    <motion.li
                        key={item.id}
                        initial={reduce ? undefined : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.08 }}
                        transition={{ duration: 0.45, delay: Math.min((idx % 4) * 0.05, 0.18), ease: [0.16, 1, 0.3, 1] }}
                    >
                        <button
                            type="button"
                            onClick={() => setSelected(idx)}
                            className="site-card group block h-full w-full rounded-2xl bg-white p-2 text-left sm:p-3"
                        >
                            <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-[#FAF8F5]">
                                {item.image_url && (
                                    <img
                                        src={item.image_url}
                                        alt={item.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                                    />
                                )}
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                                {item.kind === 'hof' && (
                                    <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-50/95 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-900 shadow-sm backdrop-blur sm:left-2 sm:top-2 sm:px-2.5 sm:py-1 sm:text-[10px]">
                                        <Award className="h-2.5 w-2.5 text-amber-600 sm:h-3 sm:w-3" aria-hidden="true" />
                                        <span className="sm:hidden">HOF</span>
                                        <span className="hidden sm:inline">Hall of Fame</span>
                                    </span>
                                )}
                                <span className="absolute bottom-2.5 left-2.5 hidden items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-slate-900 opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100 sm:inline-flex">
                                    <ZoomIn className="site-primary-text h-3.5 w-3.5" aria-hidden="true" /> View Artwork
                                </span>
                            </span>
                            <span className="mt-2.5 block px-1 pb-0.5 sm:mt-3 sm:pb-1">
                                <span className="block truncate font-site-display text-sm font-bold text-slate-900 sm:text-base">{item.title}</span>
                                <span className="mt-0.5 block truncate text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:text-[11px]">{item.category}</span>
                                <StudentAttribution item={item} compact />
                            </span>
                        </button>
                    </motion.li>
                ))}
            </ul>

            {filtered.length > visible && (
                <div className="mt-7 flex justify-center sm:mt-8">
                    <button
                        type="button"
                        onClick={() => setVisible((v) => v + 8)}
                        className="site-primary-outline min-h-[46px] rounded-full px-7 text-sm font-bold transition-transform active:scale-95 sm:min-h-[48px]"
                    >
                        Show more artworks ({filtered.length - visible})
                    </button>
                </div>
            )}

            <ExhibitionLightbox items={filtered} index={selected} onClose={close} onNavigate={navigate} />
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Achievements (light milestone cards)                               */
/* ------------------------------------------------------------------ */

export function AchievementShowcase({ items }) {
    const reduce = useReducedMotion();
    const [selected, setSelected] = useState(null);
    const lightboxItems = useMemo(
        () => items.filter((a) => a.image_url).map((a, i) => ({
            id: a.id || `a-${i}`,
            image_url: a.image_url,
            title: a.title || 'Achievement',
            category: a.year ? String(a.year) : 'Achievement'
        })),
        [items]
    );
    const openFor = (ach) => {
        const idx = lightboxItems.findIndex((l) => l.image_url === ach.image_url);
        if (idx >= 0) setSelected(idx);
    };
    const navigate = useCallback(
        (dir) => setSelected((cur) => (cur === null ? cur : (cur + dir + lightboxItems.length) % lightboxItems.length)),
        [lightboxItems.length]
    );
    const close = useCallback(() => setSelected(null), []);

    return (
        <>
            <ul className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
                {items.map((ach, idx) => (
                    <motion.li
                        key={ach.id || idx}
                        initial={reduce ? undefined : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.5, delay: Math.min((idx % 3) * 0.06, 0.18), ease: [0.16, 1, 0.3, 1] }}
                        className="site-card group flex flex-col overflow-hidden rounded-2xl"
                    >
                        {ach.image_url && (
                            <button
                                type="button"
                                onClick={() => openFor(ach)}
                                aria-label={`View image for ${ach.title}`}
                                className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAF8F5]"
                            >
                                <img
                                    src={ach.image_url}
                                    alt={ach.title || 'Achievement'}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                                />
                                <span className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-slate-800 opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                                </span>
                            </button>
                        )}
                        <div className="flex flex-1 flex-col p-4 sm:p-5">
                            <div className="mb-3 flex items-center justify-between gap-3">
                                <span className="site-primary-soft site-primary-text flex h-10 w-10 items-center justify-center rounded-xl">
                                    <Award className="h-5 w-5" aria-hidden="true" />
                                </span>
                                {ach.year && (
                                    <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                                        {ach.year}
                                    </span>
                                )}
                            </div>
                            <h3 className="font-site-display text-lg font-bold leading-snug text-slate-900">{ach.title}</h3>
                            {ach.description && <p className="mt-2 text-sm leading-relaxed text-slate-600">{ach.description}</p>}
                        </div>
                    </motion.li>
                ))}
            </ul>
            <ExhibitionLightbox items={lightboxItems} index={selected} onClose={close} onNavigate={navigate} />
        </>
    );
}

export function GraduationMark({ className = '' }) {
    return <GraduationCap className={className} aria-hidden="true" />;
}
