"use client";
import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen, ChevronDown, Clock, GraduationCap, Sparkles, Users } from 'lucide-react';
import { AdmissionButton } from './SiteMotion';
import beginnerImage from './course-art/beginner.webp';
import primaryImage from './course-art/primary.webp';
import juniorImage from './course-art/junior.webp';
import visharadImage from './course-art/visharad.webp';
import aptitudeImage from './course-art/fad.webp';
import paintingImage from './course-art/ddp.webp';
import designImage from './course-art/dadp.webp';

const TRACK_IMAGES = {
    'early-foundation': '/course-images/art-foundation.jpg',
    beginner: beginnerImage.src,
    primary: primaryImage.src,
    junior: juniorImage.src,
    visharad: visharadImage.src,
    praveen: '/course-images/art-fine-painting.jpg',
    fad: aptitudeImage.src,
    accdc: '/course-images/art-design-craft.jpg',
    ddp: paintingImage.src,
    dadp: designImage.src
};

function resolveTrackImage(track, level) {
    return (level && level.customImage) || TRACK_IMAGES[track.trackType] || track.imageUrl || '';
}

function LevelSyllabusPanel({ level, fullWidthButton = false }) {
    const reduce = useReducedMotion();
    const details = [
        { icon: Clock, label: 'Duration', value: level.programmeDuration || level.brochureDuration || level.duration },
        { icon: Users, label: 'Age', value: level.age || level.targetAge },
        { icon: GraduationCap, label: level.qualification ? 'Qualification' : 'Standard', value: level.qualification || level.standard }
    ].filter((item) => item.value);

    return (
        <AnimatePresence mode="wait" initial={false}>
            <motion.div
                key={level.raw}
                initial={reduce ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 flex flex-1 flex-col rounded-2xl border border-slate-200 bg-[#FAF8F5] p-4 sm:p-5"
                aria-live="polite"
            >
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Selected level</p>
                        <h4 className="mt-1 font-site-display text-lg font-bold text-slate-900 sm:text-xl">{level.level}</h4>
                    </div>
                    <span className="site-primary-soft site-primary-text flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                    </span>
                </div>

                {details.length > 0 && (
                    <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {details.map(({ icon: Icon, label, value }) => (
                            <div key={label} className="min-w-0 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5">
                                <dt className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                                    <Icon className="site-primary-text h-3.5 w-3.5 shrink-0" aria-hidden="true" />{label}
                                </dt>
                                <dd className="mt-1 break-words text-sm font-bold leading-snug text-slate-800">{value}</dd>
                            </div>
                        ))}
                    </dl>
                )}

                <p className="mt-3 text-sm leading-relaxed text-slate-700">{level.description}</p>

                {level.topics.length > 0 ? (
                    <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label="Syllabus topics">
                        {level.topics.map((topic) => (
                            <li
                                key={topic}
                                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                            >
                                {topic}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="mt-3.5 inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">
                        <Sparkles className="site-primary-text h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        Guided studio practicals &amp; annual CFAC assessment readiness
                    </p>
                )}

                <div className="mt-auto pt-5">
                    <AdmissionButton
                        course={level.raw}
                        className={`site-primary-bg site-primary-glow site-btn-sheen inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition-transform hover:-translate-y-0.5 active:scale-[0.98] sm:rounded-full ${
                            fullWidthButton ? 'w-full' : 'w-full sm:w-auto'
                        }`}
                    >
                        Apply for {level.level} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </AdmissionButton>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}

function MobileAccordionTrack({ track, isOpen, onToggle, activeLevelIndex, onSelectLevel }) {
    const reduce = useReducedMotion();
    const level = track.levels[Math.min(activeLevelIndex, track.levels.length - 1)];
    const thumbImage = resolveTrackImage(track, level);

    return (
        <article className={`site-card overflow-hidden rounded-2xl bg-white transition-all ${isOpen ? 'site-primary-border ring-1 ring-[color:color-mix(in_srgb,var(--site-primary)_18%,transparent)]' : ''}`}>
            <button
                type="button"
                aria-expanded={isOpen}
                onClick={onToggle}
                className="flex w-full items-center gap-3.5 p-3.5 text-left transition-colors active:bg-slate-50"
            >
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-[#FAF8F5]">
                    {thumbImage && (
                        <img src={thumbImage} alt="" className="h-full w-full object-cover" loading="lazy" />
                    )}
                </span>
                <span className="min-w-0 flex-1">
                    <span className="site-primary-text block truncate text-[10px] font-bold uppercase tracking-wider">
                        {track.stage || track.stream}
                    </span>
                    <span className="mt-0.5 block font-site-display text-base font-bold leading-snug text-slate-900">
                        {track.title}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                        <span>{track.stream}</span>
                        <span aria-hidden="true">&bull;</span>
                        <span className="rounded-full bg-[#FAF8F5] px-2 py-0.5 font-bold text-slate-700">
                            {track.levels.length} {track.levels.length === 1 ? 'level' : 'levels'}
                        </span>
                    </span>
                </span>
                <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#FAF8F5] text-slate-700 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                    }`}
                >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden border-t border-slate-100"
                    >
                        <div className="p-4 pt-3.5">
                            <p className="text-sm leading-relaxed text-slate-600">{track.blurb}</p>

                            <div className="mt-4">
                                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                    Select a level
                                </p>
                                <div className="flex flex-wrap gap-2" role="group" aria-label={`${track.title} levels`}>
                                    {track.levels.map((item, index) => {
                                        const isActive = index === activeLevelIndex;
                                        return (
                                            <button
                                                key={item.raw}
                                                type="button"
                                                aria-pressed={isActive}
                                                onClick={() => onSelectLevel(index)}
                                                className={`min-h-[42px] rounded-full border px-3.5 text-xs font-bold transition-all active:scale-95 ${
                                                    isActive
                                                        ? 'site-primary-bg border-transparent shadow-sm'
                                                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                                                }`}
                                            >
                                                {item.level}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <LevelSyllabusPanel level={level} fullWidthButton />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </article>
    );
}

function DesktopStudioStage({ track, activeLevelIndex, onSelectLevel }) {
    const reduce = useReducedMotion();
    const level = track.levels[Math.min(activeLevelIndex, track.levels.length - 1)];
    const heroImage = resolveTrackImage(track, level);

    return (
        <AnimatePresence mode="wait" initial={false}>
            <motion.article
                key={track.id}
                initial={reduce ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="site-matte flex flex-col overflow-hidden rounded-3xl bg-white"
            >
                <div className="relative h-52 overflow-hidden bg-[#FAF8F5] xl:h-56">
                    {heroImage && (
                        <img src={heroImage} alt="" className="h-full w-full object-cover" />
                    )}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/40 to-transparent"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-sm backdrop-blur">
                        {track.stream}
                    </span>
                    <span className="absolute right-5 top-5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-sm backdrop-blur">
                        {track.levels.length} {track.levels.length === 1 ? 'level' : 'levels'}
                    </span>
                </div>

                <div className="flex flex-1 flex-col p-6 xl:p-7">
                    {track.stage && (
                        <p className="site-primary-text text-xs font-bold uppercase tracking-wider">{track.stage}</p>
                    )}
                    <h3 className="mt-1.5 text-balance font-site-display text-2xl font-bold leading-tight text-slate-900 xl:text-[1.7rem]">
                        {track.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{track.blurb}</p>

                    <div className="mt-5">
                        <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                            Select a level in this track
                        </p>
                        <div className="flex flex-wrap gap-2" role="group" aria-label={`${track.title} levels`}>
                            {track.levels.map((item, index) => {
                                const isActive = index === activeLevelIndex;
                                return (
                                    <button
                                        key={item.raw}
                                        type="button"
                                        aria-pressed={isActive}
                                        onClick={() => onSelectLevel(index)}
                                        className={`min-h-[42px] rounded-full border px-4 text-sm font-bold transition-all active:scale-95 ${
                                            isActive
                                                ? 'site-primary-bg border-transparent shadow-sm'
                                                : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                                        }`}
                                    >
                                        {item.level}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <LevelSyllabusPanel level={level} />
                </div>
            </motion.article>
        </AnimatePresence>
    );
}

export default function CourseTracksShowcase({ tracks }) {
    const reduce = useReducedMotion();
    const streams = useMemo(() => [...new Set(tracks.map((track) => track.stream))], [tracks]);
    const [activeStream, setActiveStream] = useState('ALL');

    const visible = useMemo(
        () => (activeStream === 'ALL' ? tracks : tracks.filter((track) => track.stream === activeStream)),
        [tracks, activeStream]
    );

    const [expandedId, setExpandedId] = useState(() => (tracks[0] ? tracks[0].id : ''));
    const [desktopId, setDesktopId] = useState(() => (tracks[0] ? tracks[0].id : ''));
    const [levelIndexMap, setLevelIndexMap] = useState({});

    const activeDesktopTrack = useMemo(
        () => visible.find((t) => t.id === desktopId) || visible[0] || null,
        [visible, desktopId]
    );

    const handleStreamChange = (stream) => {
        setActiveStream(stream);
        const nextVisible = stream === 'ALL' ? tracks : tracks.filter((t) => t.stream === stream);
        if (nextVisible[0]) {
            setExpandedId(nextVisible[0].id);
            setDesktopId(nextVisible[0].id);
        }
    };

    const setTrackLevel = (trackId, idx) => {
        setLevelIndexMap((prev) => ({ ...prev, [trackId]: idx }));
    };

    const showArtGuidance = visible.some((track) =>
        ['beginner', 'primary', 'junior', 'visharad', 'praveen', 'fad', 'accdc', 'ddp'].includes(track.trackType)
    );

    return (
        <div>
            {streams.length >= 2 && (
                <div className="mb-6 flex flex-wrap gap-2 sm:mb-8" role="group" aria-label="Filter by stream">
                    {['ALL', ...streams].map((stream) => {
                        const active = activeStream === stream;
                        return (
                            <button
                                key={stream}
                                type="button"
                                aria-pressed={active}
                                onClick={() => handleStreamChange(stream)}
                                className={`relative min-h-[42px] rounded-full border px-4 text-xs font-semibold transition-colors sm:min-h-[44px] sm:px-5 sm:text-sm ${
                                    active
                                        ? 'border-transparent text-white shadow-sm'
                                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                                }`}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="course-stream-pill"
                                        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 30 }}
                                        className="site-primary-bg absolute inset-0 rounded-full"
                                    />
                                )}
                                <span className="relative z-10">{stream === 'ALL' ? 'All Streams' : stream}</span>
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Mobile & Tablet (< 1024px): Compact Expandable Track Accordions */}
            <div className="space-y-3 lg:hidden">
                {visible.map((track) => (
                    <MobileAccordionTrack
                        key={track.id}
                        track={track}
                        isOpen={expandedId === track.id}
                        onToggle={() => setExpandedId((cur) => (cur === track.id ? '' : track.id))}
                        activeLevelIndex={levelIndexMap[track.id] || 0}
                        onSelectLevel={(idx) => setTrackLevel(track.id, idx)}
                    />
                ))}
            </div>

            {/* Desktop (>= 1024px): Master-Detail Interactive Studio Layout */}
            {activeDesktopTrack && (
                <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-7">
                    <div className="lg:sticky lg:top-24 lg:col-span-4">
                        <div className="rounded-3xl border border-slate-200/90 bg-white p-2.5 shadow-sm">
                            <p className="px-3 pb-2 pt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                                Progression Directory ({visible.length})
                            </p>
                            <ul className="space-y-1.5" role="list">
                                {visible.map((track) => {
                                    const isSelected = track.id === activeDesktopTrack.id;
                                    const levelIdx = levelIndexMap[track.id] || 0;
                                    const trackThumb = resolveTrackImage(track, track.levels[levelIdx]);

                                    return (
                                        <li key={track.id}>
                                            <button
                                                type="button"
                                                aria-pressed={isSelected}
                                                onClick={() => setDesktopId(track.id)}
                                                className={`relative flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition-colors ${
                                                    isSelected ? 'text-slate-900' : 'text-slate-700 hover:bg-[#FAF8F5]'
                                                }`}
                                            >
                                                {isSelected && (
                                                    <motion.span
                                                        layoutId="desktop-track-active"
                                                        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 32 }}
                                                        className="site-primary-soft site-primary-border absolute inset-0 rounded-2xl border"
                                                    />
                                                )}
                                                <span className="relative z-10 h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-[#FAF8F5]">
                                                    {trackThumb && (
                                                        <img src={trackThumb} alt="" className="h-full w-full object-cover" loading="lazy" />
                                                    )}
                                                </span>
                                                <span className="relative z-10 min-w-0 flex-1">
                                                    <span className={`block truncate text-[10px] font-bold uppercase tracking-wider ${
                                                        isSelected ? 'site-primary-text' : 'text-slate-500'
                                                    }`}>
                                                        {track.stream}
                                                    </span>
                                                    <span className="block truncate font-site-display text-sm font-bold leading-snug text-slate-900">
                                                        {track.title}
                                                    </span>
                                                </span>
                                                <span className={`relative z-10 shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                                                    isSelected
                                                        ? 'site-primary-bg'
                                                        : 'border border-slate-200 bg-white text-slate-600'
                                                }`}>
                                                    {track.levels.length} {track.levels.length === 1 ? 'lvl' : 'lvls'}
                                                </span>
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>

                    <div className="lg:col-span-8">
                        <DesktopStudioStage
                            track={activeDesktopTrack}
                            activeLevelIndex={levelIndexMap[activeDesktopTrack.id] || 0}
                            onSelectLevel={(idx) => setTrackLevel(activeDesktopTrack.id, idx)}
                        />
                    </div>
                </div>
            )}

            {showArtGuidance && (
                <details className="group mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                        <span>Art course admission guidance</span>
                        <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
                        <li>Direct admission is available up to 1st Year with age proof. From 2nd to 7th Year, previous art qualification proof is required.</li>
                        <li>Direct entry to FAD is available only at FAD I, subject to the age criteria and basic art knowledge. FAD II onwards requires previous art qualification proof.</li>
                        <li>The design and craft certificate and drawing and painting diploma are two-year programmes for learners aged 16 or above with Class 10 or equivalent qualification.</li>
                        <li>Teachers assess artistic skills and suitability before enrolment. Please contact the school about qualification documents.</li>
                    </ul>
                </details>
            )}
        </div>
    );
}
