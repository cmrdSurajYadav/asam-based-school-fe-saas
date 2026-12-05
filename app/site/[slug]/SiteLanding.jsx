import React from 'react';
import {
    Award, BookOpen, MapPin, Mail, Phone, ShieldCheck, Quote, GraduationCap,
    Smartphone, MessageCircle, ArrowRight, ArrowUpRight, ClipboardCheck, Users, Clock
} from 'lucide-react';
import { SiteNavbar, SiteFooter } from './SiteChrome';
import { resolveMediaUrl } from './lib';
import {
    SITE_LINKS, buildCourseTracks, buildWhatsappHref, currentSessionLabel,
    resolveHeroFallbackImage, sanitizeAssociation, formatCleanAddress
} from './courseHelpers';
import {
    AdmissionProvider, AdmissionButton, LiveDot, Reveal, AnimatedCard, HeroFloat,
    ExhibitionGallery, AchievementShowcase, MobileBottomDock
} from './SiteMotion';
import CourseTracksShowcase from './CourseTracksShowcase';
import FacilitiesShowcase from './FacilitiesShowcase';

function SectionHeading({ eyebrow, title, intro, className = '' }) {
    return (
        <Reveal className={`mb-8 max-w-2xl sm:mb-10 ${className}`}>
            <p className="site-primary-text text-xs font-bold uppercase tracking-[0.2em]">{eyebrow}</p>
            <h2 className="mt-2 text-balance font-site-display text-2xl font-bold leading-[1.15] text-slate-900 sm:text-4xl">{title}</h2>
            {intro && <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">{intro}</p>}
        </Reveal>
    );
}

function Paragraphs({ text, className = '' }) {
    return String(text || '')
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => <p key={i} className={className}>{p}</p>);
}

const COMMITMENTS = [
    { title: 'Official CFAC Associated Curriculum', copy: 'Programs follow the CFAC progression chart from foundation to diploma.', icon: BookOpen },
    { title: 'Structured Practical & Theory Training', copy: 'Guided studio practice balanced with theory in every level.', icon: ClipboardCheck },
    { title: 'Annual CFAC Exams & Certification', copy: 'Recognised assessments and certificates issued through CFAC.', icon: Award },
    { title: 'My CFAC Parent & Student Digital Access', copy: 'Lesson plans, results and notices available on app and web.', icon: Smartphone }
];

export default function SiteLanding({ data, basePath }) {
    const { school, website, syllabus_catalog = {}, hall_of_fame = [], recent_events = [] } = data;
    const toggles = website.section_toggles || {};
    const social = website.social_links || {};
    const homeHref = basePath || '/';

    const schoolName = sanitizeAssociation(school.name);
    const primaryColor = website.primary_color || '#015889';
    const accentColor = website.accent_color || '#F59E0B';
    const logoSrc = resolveMediaUrl(school.logo_url);
    const locationShort = formatCleanAddress([school.city, school.state].filter(Boolean).join(', '));
    const fullAddress = formatCleanAddress(school.postal_address || locationShort);
    const institutionType = sanitizeAssociation(school.institution_type || 'Associated Institution');
    const streams = Array.isArray(school.streams) ? school.streams.filter(Boolean) : [];
    const courses = Array.isArray(school.courses) ? school.courses : [];

    const showPrincipal = toggles.show_principal !== false;
    const showCourses = toggles.show_courses !== false && courses.length > 0;
    const showFacilities = toggles.show_facilities !== false;
    const showStudentLogin = toggles.show_student_portal !== false;

    /* Hero image: uploaded banner, else a stream-matched course artwork */
    const uploadedBanner = resolveMediaUrl(website.hero_banner_url || website.banner_url);
    const heroImage = uploadedBanner || resolveHeroFallbackImage(school);

    /* Course progression tracks (assigned courses only) */
    const tracks = buildCourseTracks(courses, website.course_details || {}, syllabus_catalog).map((t) => ({
        ...t,
        imageUrl: resolveMediaUrl(t.imageUrl),
        levels: t.levels.map((l) => ({ ...l, customImage: resolveMediaUrl(l.customImage) }))
    }));
    const trackCount = tracks.length;

    /* Achievements */
    const achievements = (Array.isArray(website.achievements) ? website.achievements : [])
        .filter((a) => a && (a.title || a.description))
        .map((a, i) => ({
            id: a.id || `ach-${i}`,
            title: sanitizeAssociation(a.title || ''),
            year: a.year || '',
            description: sanitizeAssociation(a.description || ''),
            image_url: resolveMediaUrl(a.image_url)
        }));
    const showAchievements = toggles.show_achievements !== false && achievements.length > 0;

    /* Hall of Fame + campus gallery */
    const hofItems = toggles.show_hall_of_fame !== false
        ? (Array.isArray(hall_of_fame) ? hall_of_fame : [])
            .map((art) => ({
                id: `hof-${art.id}`,
                kind: 'hof',
                image_url: resolveMediaUrl(art.image_url),
                title: art.title || 'Featured Student Artwork',
                category: art.category || 'Hall of Fame',
                student_name: (art.student_name || '').trim(),
                class_grade: (art.class_grade || '').trim()
            }))
            .filter((i) => i.image_url)
        : [];
    const campusItems = toggles.show_gallery !== false
        ? (Array.isArray(website.gallery_images) ? website.gallery_images : [])
            .map((g, i) => {
                const url = typeof g === 'string' ? g : g && g.url;
                const caption = typeof g === 'string' ? '' : (g && g.caption) || '';
                return {
                    id: `campus-${i}`,
                    kind: 'campus',
                    image_url: resolveMediaUrl(url),
                    title: caption || `${schoolName} Campus`,
                    category: 'Campus Gallery',
                    student_name: '',
                    class_grade: ''
                };
            })
            .filter((i) => i.image_url)
        : [];
    const galleryItems = [...hofItems, ...campusItems];
    const showGallery = galleryItems.length > 0;

    /* Navigation */
    const navItems = [
        { label: 'About', href: `${homeHref}#about` },
        ...(showCourses ? [{ label: 'Courses', href: `${homeHref}#courses` }] : []),
        ...(showFacilities ? [{ label: 'Facilities', href: `${homeHref}#facilities` }] : []),
        ...(showGallery ? [{ label: 'Gallery', href: `${homeHref}#gallery` }] : []),
        { label: 'Contact', href: `${homeHref}#contact` }
    ];

    const whatsappHref = buildWhatsappHref(school, website);
    const mapsHref = social.map_url
        || (fullAddress ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${schoolName}, ${fullAddress}`)}` : '');

    /* Copy is normalised at render time so backend wording always reads "Associated" */
    const heroTitle = sanitizeAssociation(website.hero_title || school.name);
    const tagline = sanitizeAssociation(
        website.tagline ||
        `A CFAC Associated institution in ${locationShort || 'India'} offering structured, certified training in ${streams.join(', ') || 'the creative arts'}.`
    );
    const aboutText = sanitizeAssociation(
        website.about_text ||
        `${school.name} is an officially recognised institution associated with the Contemporary Foundation for Art and Craft (CFAC), dedicated to structured curriculum training, skill development and holistic student growth.`
    );
    const principalQuote = sanitizeAssociation(
        website.principal_quote?.trim() ||
        `Education in art and culture builds confidence, discipline and a creative character that lasts a lifetime. At ${school.name}, we mentor every learner with structured guidance and joy.`
    );
    const principalBio = sanitizeAssociation(
        website.principal_bio?.trim() ||
        `Leading academic excellence at ${school.name}, guiding students through certified foundation, intermediate and diploma milestones within the Contemporary Foundation for Art and Craft (CFAC) framework.`
    );
    const principalPhoto = resolveMediaUrl(website.principal_photo_url);

    const communityValue = school.active_students >= 10 ? `${school.active_students}+ Learners` : 'Mentored Batches';
    const sessionLabel = currentSessionLabel();
    const nextEvent = Array.isArray(recent_events) && recent_events.length > 0 ? recent_events[0] : null;

    const themeVars = { '--site-primary': primaryColor, '--site-accent': accentColor };
    const trust = [
        { label: 'Associate Code', value: school.code, icon: ShieldCheck },
        { label: 'Structured Tracks', value: trackCount > 0 ? `${trackCount} Programs` : `${courses.length} Levels`, icon: BookOpen },
        { label: 'Student Community', value: communityValue, icon: Users },
        { label: 'Student App', value: 'My CFAC Ready', icon: Smartphone }
    ];

    return (
        <div style={themeVars} className="flex min-h-screen select-text flex-col bg-white text-slate-900">
            <AdmissionProvider
                school={{ name: school.name, code: school.code }}
                courses={courses}
                logoSrc={logoSrc}
            >
                <SiteNavbar school={school} website={website} basePath={basePath} navItems={navItems} />

                {/* 1. HERO */}
                <section id="top" className="site-hero-wash relative overflow-hidden">
                    <div aria-hidden="true" className="site-atelier-dots pointer-events-none absolute inset-0 opacity-45" />
                    <div
                        aria-hidden="true"
                        className="site-ambient-drift pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full opacity-20 blur-3xl sm:h-80 sm:w-80"
                        style={{ background: 'radial-gradient(circle, var(--site-primary) 0%, transparent 70%)' }}
                    />
                    <div
                        aria-hidden="true"
                        className="site-ambient-drift pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl sm:h-96 sm:w-96"
                        style={{ background: 'radial-gradient(circle, var(--site-accent) 0%, transparent 70%)' }}
                    />
                    <div className="relative mx-auto grid max-w-[1328px] grid-cols-1 items-center gap-7 px-4 pb-10 pt-5 sm:gap-8 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-14">
                        <div className="site-rise lg:col-span-7">
                            <p className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/90 px-3 py-2 text-[11px] font-bold leading-snug text-slate-700 shadow-sm backdrop-blur sm:rounded-full sm:py-1.5 sm:pl-2 sm:pr-4 sm:text-xs">
                                <img src={SITE_LINKS.cfacCrest} alt="" className="h-5 w-5 shrink-0 object-contain sm:h-6 sm:w-6" />
                                <span className="min-w-0">
                                    {institutionType} &bull; CFAC Associated{' '}
                                    <span className="whitespace-nowrap">({school.code})</span>
                                    {locationShort && <> &bull; {locationShort}</>}
                                </span>
                            </p>

                            <h1 className="mt-4 text-balance font-site-display text-[2rem] font-bold leading-[1.1] tracking-tight text-slate-900 sm:mt-5 sm:text-5xl lg:text-[3.3rem]">
                                {heroTitle}
                            </h1>
                            <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-lg">{tagline}</p>

                            <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                                <AdmissionButton
                                    fallbackHref="#admissions"
                                    className="site-primary-bg site-primary-glow site-btn-sheen inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition-transform hover:-translate-y-0.5 active:scale-[0.98] sm:min-h-[52px] sm:w-auto sm:rounded-full sm:px-6"
                                >
                                    <LiveDot className="bg-green-300" />
                                    <span className="whitespace-nowrap">Admission Open &mdash; Apply Online</span>
                                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                </AdmissionButton>

                                {(showCourses || whatsappHref) && (
                                    <div className={`grid w-full gap-2.5 sm:flex sm:w-auto sm:gap-3 ${showCourses && whatsappHref ? 'grid-cols-2' : 'grid-cols-1'}`}>
                                        {showCourses && (
                                            <a
                                                href="#courses"
                                                className="site-primary-outline inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-xl px-3 text-center text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5 active:scale-[0.98] sm:min-h-[52px] sm:rounded-full sm:px-6"
                                            >
                                                Explore Courses
                                            </a>
                                        )}
                                        {whatsappHref && (
                                            <a
                                                href={whatsappHref}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-emerald-200 bg-emerald-50/90 px-3 text-center text-sm font-bold text-emerald-800 shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-emerald-100 active:scale-[0.98] sm:min-h-[52px] sm:rounded-full sm:px-5"
                                            >
                                                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                                                <span className="sm:hidden">WhatsApp</span>
                                                <span className="hidden sm:inline">WhatsApp Inquiry</span>
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>

                            {heroImage && (
                                <div className="site-matte mt-5 overflow-hidden rounded-2xl p-1.5 lg:hidden">
                                    <div className="relative overflow-hidden rounded-xl bg-[#FAF8F5]">
                                        <img src={heroImage} alt={`${schoolName} atelier and learning spaces`} className="h-44 w-full object-cover sm:h-64" />
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-900/35 to-transparent"
                                        />
                                        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-sm backdrop-blur">
                                            <LiveDot /> Admissions Open {sessionLabel}
                                        </div>
                                    </div>
                                </div>
                            )}

                            <dl className="site-rise-2 mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:grid-cols-4 sm:gap-3">
                                {trust.map((t) => {
                                    const Icon = t.icon;
                                    return (
                                        <div key={t.label} className="site-card rounded-2xl bg-white/95 px-3.5 py-3 backdrop-blur">
                                            <div className="flex items-center justify-between gap-2">
                                                <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{t.label}</dt>
                                                <span className="site-primary-soft site-primary-text flex h-6 w-6 shrink-0 items-center justify-center rounded-lg">
                                                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                                </span>
                                            </div>
                                            <dd className="mt-1.5 break-words font-site-display text-sm font-bold leading-snug text-slate-900 sm:text-base">{t.value}</dd>
                                        </div>
                                    );
                                })}
                            </dl>
                        </div>

                        <div className="site-rise-2 hidden lg:col-span-5 lg:block">
                            <div className="relative mx-auto w-full max-w-md pb-4 lg:max-w-none">
                                <div
                                    aria-hidden="true"
                                    className="site-arch pointer-events-none absolute inset-0 translate-x-3 translate-y-3 border-2 border-dashed site-primary-border opacity-55"
                                />
                                <div className="site-matte site-arch relative p-3">
                                    <div className="site-arch group relative h-[340px] overflow-hidden bg-[#FAF8F5] sm:h-[420px] lg:h-[calc(100svh-240px)] lg:max-h-[500px] lg:min-h-[390px]">
                                        {heroImage && (
                                            <img
                                                src={heroImage}
                                                alt={`${schoolName} atelier and learning spaces`}
                                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                            />
                                        )}
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-900/25 to-transparent"
                                        />
                                    </div>
                                </div>

                                <div className="pointer-events-none absolute -left-4 top-12 hidden xl:block">
                                    <HeroFloat distance={5} duration={6}>
                                        <div className="flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-2 text-xs font-bold text-slate-800 shadow-md backdrop-blur">
                                            <Award className="site-primary-text h-4 w-4" aria-hidden="true" />
                                            <span>CFAC Certified Curriculum</span>
                                        </div>
                                    </HeroFloat>
                                </div>

                                <div className="absolute -bottom-1 left-1/2 w-[calc(100%-2.5rem)] max-w-[300px] -translate-x-1/2">
                                    <HeroFloat distance={4} duration={5.2}>
                                        <div className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-3 shadow-[0_16px_34px_-14px_rgba(15,23,42,0.28)] backdrop-blur">
                                            <img src={SITE_LINKS.cfacCrest} alt="" className="h-10 w-10 shrink-0 object-contain" />
                                            <div className="min-w-0">
                                                <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
                                                    <LiveDot /> Admissions Open {sessionLabel}
                                                </p>
                                                <p className="truncate text-[11px] font-semibold text-slate-500">
                                                    CFAC Associated &bull; <span className="whitespace-nowrap">{school.code}</span>
                                                </p>
                                            </div>
                                        </div>
                                    </HeroFloat>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2A. ABOUT */}
                <section id="about" className="bg-white px-4 py-12 sm:px-6 sm:py-16 md:py-24">
                    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                        <Reveal className="lg:col-span-6">
                            <p className="site-primary-text text-xs font-bold uppercase tracking-[0.2em]">About The Institution</p>
                            <h2 className="mt-2 text-balance font-site-display text-2xl font-bold leading-[1.15] text-slate-900 sm:text-4xl">
                                Cultivating talent, discipline and creative character
                            </h2>
                            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-base">
                                <Paragraphs text={aboutText} />
                            </div>
                            {streams.length > 0 && (
                                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Streams offered">
                                    {streams.map((s) => (
                                        <li key={s} className="site-primary-soft site-primary-border site-primary-text rounded-full border px-4 py-1.5 text-xs font-bold sm:text-sm">
                                            {s}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </Reveal>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                            {COMMITMENTS.map((c, i) => {
                                const Icon = c.icon;
                                return (
                                    <Reveal key={c.title} delay={i * 0.06} className="h-full">
                                        <AnimatedCard className="site-card group relative h-full overflow-hidden rounded-2xl p-5">
                                            <div className="mb-3.5 flex items-center justify-between sm:mb-4">
                                                <span className="site-primary-soft site-primary-text flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105">
                                                    <Icon className="h-5 w-5" aria-hidden="true" />
                                                </span>
                                                <span className="font-site-display text-sm font-bold text-slate-300 transition-colors group-hover:text-slate-400">
                                                    0{i + 1}
                                                </span>
                                            </div>
                                            <h3 className="font-site-display text-base font-bold leading-snug text-slate-900">{c.title}</h3>
                                            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{c.copy}</p>
                                        </AnimatedCard>
                                    </Reveal>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* 2B. PRINCIPAL'S DESK */}
                {showPrincipal && (
                    <section id="principal" className="site-paper border-y site-hairline px-4 py-12 sm:px-6 sm:py-16 md:py-24">
                        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-14">
                            {/* Mobile Editorial Author Row (< lg) */}
                            <Reveal className="flex items-center gap-4 lg:hidden">
                                <div className="site-matte h-24 w-20 shrink-0 overflow-hidden rounded-2xl p-1">
                                    <div className="h-full w-full overflow-hidden rounded-xl bg-white">
                                        {principalPhoto ? (
                                            <img src={principalPhoto} alt={school.principal_name || 'Principal'} className="h-full w-full object-cover" />
                                        ) : (
                                            <div className="site-primary-soft flex h-full w-full flex-col items-center justify-center text-center">
                                                <span className="site-primary-text font-site-display text-3xl font-bold">
                                                    {(school.principal_name || school.name || 'P').trim().charAt(0).toUpperCase()}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="min-w-0 text-left">
                                    <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                                        <Quote className="site-primary-text h-3.5 w-3.5 shrink-0" aria-hidden="true" /> Principal&apos;s Desk
                                    </p>
                                    <h3 className="mt-1 font-site-display text-xl font-bold leading-tight text-slate-900">
                                        {school.principal_name || 'Head of Institution'}
                                    </h3>
                                    <p className="site-primary-text mt-1 text-[11px] font-bold uppercase tracking-[0.12em]">
                                        Principal &bull; {schoolName}
                                    </p>
                                </div>
                            </Reveal>

                            {/* Desktop Arched Portrait (>= lg) */}
                            <Reveal className="hidden flex-col items-center lg:col-span-4 lg:flex">
                                <div className="relative">
                                    <div
                                        aria-hidden="true"
                                        className="site-arch pointer-events-none absolute -inset-2 opacity-40 blur-2xl"
                                        style={{ background: 'radial-gradient(circle, var(--site-primary) 0%, transparent 70%)' }}
                                    />
                                    <div className="site-matte site-arch relative w-72 max-w-full p-2.5">
                                        <div className="site-arch relative aspect-[4/5] overflow-hidden bg-white">
                                            {principalPhoto ? (
                                                <img src={principalPhoto} alt={school.principal_name || 'Principal'} className="h-full w-full object-cover" />
                                            ) : (
                                                <div className="site-primary-soft flex h-full w-full flex-col items-center justify-center text-center">
                                                    <span className="site-primary-text font-site-display text-7xl font-bold">
                                                        {(school.principal_name || school.name || 'P').trim().charAt(0).toUpperCase()}
                                                    </span>
                                                    <GraduationCap className="site-primary-text mt-3 h-6 w-6 opacity-60" aria-hidden="true" />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-6 text-center">
                                    <h3 className="font-site-display text-xl font-bold text-slate-900">{school.principal_name || 'Head of Institution'}</h3>
                                    <p className="site-primary-text mt-1 text-xs font-bold uppercase tracking-[0.14em]">Principal &bull; {schoolName}</p>
                                </div>
                            </Reveal>

                            <Reveal delay={0.08} className="relative lg:col-span-8">
                                <span
                                    aria-hidden="true"
                                    className="site-primary-text pointer-events-none hidden select-none font-site-display text-7xl leading-none opacity-20 lg:block"
                                >
                                    &ldquo;
                                </span>
                                <p className="hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 lg:-mt-4 lg:inline-flex">
                                    <Quote className="site-primary-text h-4 w-4" aria-hidden="true" /> From The Principal&apos;s Desk
                                </p>
                                <blockquote className="site-primary-border border-l-[3px] pl-4 text-pretty font-site-display text-xl font-medium italic leading-snug text-slate-900 sm:text-2xl lg:mt-4 lg:border-l-0 lg:pl-0 lg:text-3xl">
                                    &ldquo;{principalQuote}&rdquo;
                                </blockquote>
                                <div className="mt-5 border-t site-hairline pt-4 sm:mt-6 sm:pt-5">
                                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">About the Principal</p>
                                    <div className="mt-2 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                                        <Paragraphs text={principalBio} />
                                    </div>
                                </div>
                            </Reveal>
                        </div>
                    </section>
                )}

                {/* 2C. ACHIEVEMENTS */}
                {showAchievements && (
                    <section id="achievements" className="bg-white px-4 py-12 sm:px-6 sm:py-16 md:py-24">
                        <div className="mx-auto max-w-7xl">
                            <SectionHeading
                                eyebrow="Honours & Recognition"
                                title="Institutional Achievements"
                                intro="Milestones, exhibitions, awards and student accomplishments across the academic journey."
                            />
                            <AchievementShowcase items={achievements} />
                        </div>
                    </section>
                )}

                {/* 3. COURSES */}
                {showCourses && (
                    <section id="courses" className="site-paper border-y site-hairline px-4 py-12 sm:px-6 sm:py-16 md:py-24">
                        <div className="mx-auto max-w-7xl">
                            <SectionHeading
                                eyebrow="Academic Programs"
                                title="Courses by CFAC progression track"
                                intro={`Every level offered at ${schoolName}, grouped into the CFAC progression chart. Select a level to preview its syllabus.`}
                            />
                            <CourseTracksShowcase tracks={tracks} />
                        </div>
                    </section>
                )}

                {/* 4. FACILITIES */}
                {showFacilities && (
                    <FacilitiesShowcase school={{ name: schoolName, code: school.code }} event={nextEvent} />
                )}

                {/* 5. HALL OF FAME & GALLERY */}
                {showGallery && (
                    <section id="gallery" className="site-paper px-4 py-12 sm:px-6 sm:py-16 md:py-24">
                        <div className="mx-auto max-w-7xl">
                            <SectionHeading
                                eyebrow="Student Showcase"
                                title="Hall of Fame & Gallery"
                                intro="Outstanding student artworks and campus moments, synced from the CFAC Hall of Fame."
                            />
                            <ExhibitionGallery items={galleryItems} />
                        </div>
                    </section>
                )}

                {/* 6. ADMISSIONS BANNER */}
                <section id="admissions" className="bg-white px-4 py-12 sm:px-6 sm:py-16 md:py-20">
                    <Reveal className="mx-auto max-w-7xl">
                        <div
                            className="site-matte relative overflow-hidden rounded-3xl border border-slate-200 p-6 sm:p-12"
                            style={{
                                background:
                                    'linear-gradient(125deg, color-mix(in srgb, var(--site-primary) 10%, white) 0%, #FFFFFF 48%, color-mix(in srgb, var(--site-accent) 16%, white) 100%)'
                            }}
                        >
                            <div aria-hidden="true" className="site-atelier-dots pointer-events-none absolute inset-0 opacity-35" />
                            <div className="relative grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
                                <div className="lg:col-span-8">
                                    <p className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-700 shadow-sm">
                                        <LiveDot /> Admissions Open &bull; Current Academic Session
                                    </p>
                                    <h2 className="mt-3.5 text-balance font-site-display text-2xl font-bold leading-[1.15] text-slate-900 sm:text-4xl">
                                        Apply Online for Admission at {schoolName}
                                    </h2>
                                    <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-slate-700">
                                        {[
                                            { icon: BookOpen, text: 'Assigned CFAC Courses' },
                                            { icon: Users, text: 'Personal Faculty Guidance' },
                                            { icon: Smartphone, text: 'Instant My CFAC App Access' }
                                        ].map(({ icon: Icon, text }) => (
                                            <li key={text} className="inline-flex items-center gap-2">
                                                <Icon className="site-primary-text h-4 w-4" aria-hidden="true" /> {text}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="lg:col-span-4 lg:text-right">
                                    <AdmissionButton
                                        fallbackHref="#admissions"
                                        className="site-primary-bg site-primary-glow site-btn-sheen inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 text-sm font-bold transition-transform hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto sm:text-base"
                                    >
                                        <span>Admission Open &mdash; Apply Now</span>
                                        <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                                    </AdmissionButton>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </section>

                {/* 7. CONTACT */}
                <section id="contact" className="site-paper border-t site-hairline px-4 py-12 sm:px-6 sm:py-16 md:py-24">
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading
                            eyebrow="Admissions & Verification Desk"
                            title={`Visit or contact ${schoolName}`}
                            intro="Reach the campus directly for admission enquiries, batch timings and academic verification."
                        />
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                                <Reveal className="sm:col-span-2">
                                    <AnimatedCard className="site-card rounded-2xl p-5">
                                        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                            <MapPin className="site-primary-text h-4 w-4" aria-hidden="true" /> Campus Address
                                        </p>
                                        <p className="mt-2 text-base font-semibold leading-relaxed text-slate-900">
                                            {fullAddress || 'Registered campus address on file with CFAC'}
                                        </p>
                                        {mapsHref && (
                                            <a href={mapsHref} target="_blank" rel="noreferrer" className="site-primary-text mt-3 inline-flex min-h-[44px] items-center gap-1 text-sm font-bold hover:underline">
                                                Open in Google Maps <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                            </a>
                                        )}
                                    </AnimatedCard>
                                </Reveal>

                                <Reveal delay={0.05}>
                                    <AnimatedCard className="site-card h-full rounded-2xl p-5">
                                        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                            <Phone className="site-primary-text h-4 w-4" aria-hidden="true" /> Phone
                                        </p>
                                        <p className="mt-2 text-base font-bold text-slate-900">
                                            {school.contact_phone ? <a href={`tel:${school.contact_phone}`} className="hover:underline">{school.contact_phone}</a> : 'Not listed'}
                                        </p>
                                    </AnimatedCard>
                                </Reveal>

                                <Reveal delay={0.1}>
                                    <AnimatedCard className="site-card h-full rounded-2xl p-5">
                                        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                            <Mail className="site-primary-text h-4 w-4" aria-hidden="true" /> Email
                                        </p>
                                        <p className="mt-2 break-all text-base font-bold text-slate-900">
                                            {school.contact_email ? <a href={`mailto:${school.contact_email}`} className="hover:underline">{school.contact_email}</a> : 'Not listed'}
                                        </p>
                                    </AnimatedCard>
                                </Reveal>

                                {whatsappHref && (
                                    <Reveal delay={0.12} className="sm:col-span-2">
                                        <a
                                            href={whatsappHref}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 text-base font-bold text-emerald-800 transition-transform hover:-translate-y-0.5 hover:bg-emerald-100 active:scale-[0.99]"
                                        >
                                            <MessageCircle className="h-5 w-5" aria-hidden="true" /> Chat instantly on WhatsApp
                                        </a>
                                    </Reveal>
                                )}
                            </div>

                            <Reveal delay={0.08} className="lg:col-span-5">
                                <div className="site-matte h-full rounded-3xl p-6 sm:p-8">
                                    <p className="site-primary-text text-xs font-bold uppercase tracking-[0.2em]">Visit or Enquire</p>
                                    <h3 className="mt-2 font-site-display text-2xl font-bold text-slate-900">{schoolName}</h3>
                                    <dl className="mt-5 space-y-4 text-sm">
                                        <div className="flex items-start gap-3">
                                            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                                            <div>
                                                <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">CFAC Associate Code</dt>
                                                <dd className="whitespace-nowrap font-bold text-slate-900">{school.code}</dd>
                                            </div>
                                        </div>
                                        {school.principal_name && (
                                            <div className="flex items-start gap-3">
                                                <GraduationCap className="site-primary-text mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                                                <div>
                                                    <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Principal</dt>
                                                    <dd className="font-bold text-slate-900">{school.principal_name}</dd>
                                                </div>
                                            </div>
                                        )}
                                        {website.timings && (
                                            <div className="flex items-start gap-3">
                                                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                                                <div>
                                                    <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Class Timings</dt>
                                                    <dd className="font-bold text-slate-900">{website.timings}</dd>
                                                </div>
                                            </div>
                                        )}
                                    </dl>

                                    {(social.instagram || social.facebook || social.youtube) && (
                                        <div className="mt-5 flex flex-wrap gap-2 border-t site-hairline pt-5">
                                            {[
                                                { href: social.instagram, label: 'Instagram' },
                                                { href: social.facebook, label: 'Facebook' },
                                                { href: social.youtube, label: 'YouTube' }
                                            ].filter((s) => s.href).map((s) => (
                                                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-[42px] items-center rounded-full border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950">
                                                    {s.label}
                                                </a>
                                            ))}
                                        </div>
                                    )}

                                    <AdmissionButton
                                        fallbackHref="#admissions"
                                        className="site-primary-outline mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
                                    >
                                        Open Admission Form <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                    </AdmissionButton>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </section>

                <SiteFooter school={school} website={website} basePath={basePath} />
                <MobileBottomDock
                    phone={school.contact_phone}
                    whatsappHref={whatsappHref}
                    showStudentLogin={showStudentLogin}
                    homeHref={homeHref}
                />
            </AdmissionProvider>
        </div>
    );
}
