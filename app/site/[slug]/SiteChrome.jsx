import React from 'react';
import Link from 'next/link';
import { Phone, Mail, LogIn, MapPin, ArrowUpRight } from 'lucide-react';
import { resolveMediaUrl } from './lib';
import { MobileNavController, AdmissionButton, LiveDot, ScrollProgressBar } from './SiteMotion';
import { SITE_LINKS, sanitizeAssociation, buildWhatsappHref, formatCleanAddress } from './courseHelpers';

function themeStyle(website) {
    return {
        '--site-primary': website.primary_color || '#015889',
        '--site-accent': website.accent_color || '#F59E0B'
    };
}

export function buildDefaultNav(school, website, homeHref) {
    const toggles = website.section_toggles || {};
    return [
        { label: 'About', href: `${homeHref}#about` },
        ...(toggles.show_courses !== false && (school.courses || []).length > 0
            ? [{ label: 'Courses', href: `${homeHref}#courses` }]
            : []),
        ...(toggles.show_facilities !== false ? [{ label: 'Facilities', href: `${homeHref}#facilities` }] : []),
        { label: 'Contact', href: `${homeHref}#contact` }
    ];
}

function SchoolMark({ logoSrc, name, size = 'h-11 w-11' }) {
    return (
        <span className={`${size} flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-sm`}>
            {logoSrc ? (
                <img src={logoSrc} alt={`${name} logo`} className="h-full w-full object-contain" />
            ) : (
                <span className="site-primary-bg flex h-full w-full items-center justify-center rounded-lg font-site-display text-lg font-bold">
                    {(name || 'S').charAt(0).toUpperCase()}
                </span>
            )}
        </span>
    );
}

export function SiteNotFound({ slug }) {
    return (
        <div className="flex min-h-screen select-text items-center justify-center bg-[#FAF8F5] p-6 text-slate-900">
            <div className="site-matte w-full max-w-md rounded-3xl p-8 text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-white p-2">
                    <img src={SITE_LINKS.cfacCrest} alt="CFAC" className="h-full w-full object-contain" />
                </div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">CFAC Institutional Network</p>
                <h1 className="mb-3 text-balance font-site-display text-2xl font-bold text-slate-900">Institution Website Not Found</h1>
                <p className="mb-6 text-sm leading-relaxed text-slate-600">
                    No active school website is currently published for{' '}
                    <span className="font-mono font-bold text-slate-800">{slug}.cfac.in</span>. Please verify the web address or contact the institution directly.
                </p>
                <a
                    href={SITE_LINKS.cfac}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#015889] px-6 text-sm font-bold text-white transition-colors hover:bg-[#014a73]"
                >
                    Visit CFAC Official Website
                </a>
            </div>
        </div>
    );
}

export function SiteNavbar({ school, website, basePath, navItems }) {
    const logoSrc = resolveMediaUrl(school.logo_url);
    const homeHref = basePath || '/';
    const toggles = website.section_toggles || {};
    const showStudentLogin = toggles.show_student_portal !== false;
    const whatsappHref = buildWhatsappHref(school, website);
    const nav = navItems || buildDefaultNav(school, website, homeHref);
    const schoolName = sanitizeAssociation(school.name);

    return (
        <div style={{ display: 'contents', ...themeStyle(website) }}>
            {/* Top institutional strip */}
            <div className="hidden border-b border-slate-200/80 bg-[#F4F7FB] text-xs text-slate-700 md:block">
                <div className="mx-auto flex max-w-[1328px] items-center justify-between gap-4 px-6 py-2">
                    <div className="flex min-w-0 items-center gap-5">
                        {school.contact_phone && (
                            <a href={`tel:${school.contact_phone}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-950">
                                <Phone className="site-cfac-text h-3.5 w-3.5" aria-hidden="true" />
                                <span>{school.contact_phone}</span>
                            </a>
                        )}
                        {school.contact_email && (
                            <a href={`mailto:${school.contact_email}`} className="inline-flex min-w-0 items-center gap-1.5 transition-colors hover:text-slate-950">
                                <Mail className="site-cfac-text h-3.5 w-3.5" aria-hidden="true" />
                                <span className="truncate">{school.contact_email}</span>
                            </a>
                        )}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1.5 pr-3 font-semibold text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                        <img src={SITE_LINKS.cfacCrest} alt="" className="h-5 w-5 object-contain" />
                        <span>
                            CFAC Associated Institution &bull; Code:{' '}
                            <span className="whitespace-nowrap font-bold">{school.code}</span>
                        </span>
                    </span>
                </div>
            </div>

            {/* Sticky main navbar */}
            <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 shadow-[0_6px_24px_-18px_rgba(15,23,42,0.18)] backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-[1328px] items-center justify-between gap-2.5 px-3.5 sm:gap-3 sm:px-6 lg:h-[72px]">
                    <Link href={homeHref} className="flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label={`${schoolName} home`}>
                        <SchoolMark logoSrc={logoSrc} name={school.name} size="h-9 w-9 sm:h-10 sm:w-10 lg:h-11 lg:w-11" />
                        <span className="min-w-0">
                            <span className="block max-w-[140px] truncate font-site-display text-[14px] font-bold leading-tight text-slate-900 min-[390px]:max-w-[175px] sm:max-w-[260px] sm:text-[15px] lg:max-w-[190px] lg:text-base xl:max-w-[280px]">
                                {schoolName}
                            </span>
                            <span className="mt-0.5 flex items-center gap-1 lg:hidden">
                                <img src={SITE_LINKS.cfacCrest} alt="" className="h-3.5 w-3.5 shrink-0 object-contain" />
                                <span className="site-cfac-text truncate text-[10px] font-bold leading-none tracking-wide">
                                    CFAC Associated
                                </span>
                            </span>
                        </span>
                        <span className="hidden h-8 w-px bg-slate-300 lg:block" aria-hidden="true" />
                        <span className="hidden items-center gap-1.5 lg:flex">
                            <img src={SITE_LINKS.cfacCrest} alt="CFAC" className="h-9 w-9 object-contain" />
                            <span className="site-cfac-text hidden text-[10px] font-bold uppercase leading-none tracking-widest xl:block">Associated</span>
                        </span>
                    </Link>

                    <nav aria-label="Primary" className="hidden items-center gap-5 text-sm font-semibold text-slate-700 lg:flex xl:gap-8">
                        {nav.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="relative whitespace-nowrap py-1 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[color:var(--site-primary)] after:transition-all after:duration-200 hover:text-slate-950 hover:after:w-full"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div className="flex shrink-0 items-center gap-2">
                        {showStudentLogin && (
                            <a
                                href={SITE_LINKS.portal}
                                className="site-primary-outline hidden min-h-[44px] items-center gap-1.5 rounded-full px-4 text-sm font-bold transition-transform hover:-translate-y-0.5 active:scale-95 lg:inline-flex"
                            >
                                <LogIn className="h-4 w-4" aria-hidden="true" /> Student Login
                            </a>
                        )}
                        <AdmissionButton
                            fallbackHref={`${homeHref}#admissions`}
                            className="site-primary-bg site-btn-sheen inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 text-xs font-bold shadow-sm transition-transform active:scale-95 sm:hidden"
                        >
                            <LiveDot className="bg-green-300" />
                            <span className="whitespace-nowrap">Apply</span>
                        </AdmissionButton>
                        <AdmissionButton
                            fallbackHref={`${homeHref}#admissions`}
                            className="site-primary-bg site-btn-sheen hidden min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-bold shadow-sm transition-transform hover:-translate-y-0.5 active:scale-95 sm:inline-flex sm:px-5 sm:text-sm"
                        >
                            <LiveDot className="bg-green-300" />
                            <span className="whitespace-nowrap">Admission Open</span>
                        </AdmissionButton>
                        <MobileNavController
                            schoolName={schoolName}
                            logoSrc={logoSrc}
                            homeHref={homeHref}
                            navLinks={nav}
                            phone={school.contact_phone}
                            whatsappHref={whatsappHref}
                            showStudentLogin={showStudentLogin}
                            showFacilities={toggles.show_facilities !== false}
                        />
                    </div>
                </div>
                <ScrollProgressBar />
            </header>
        </div>
    );
}

export function SiteFooter({ school, website, basePath, navItems }) {
    const homeHref = basePath || '/';
    const logoSrc = resolveMediaUrl(school.logo_url);
    const toggles = website.section_toggles || {};
    const social = website.social_links || {};
    const year = new Date().getFullYear();
    const schoolName = sanitizeAssociation(school.name);
    const summary = formatCleanAddress(school.postal_address || [school.city, school.state].filter(Boolean).join(', '));

    const links = navItems || [
        { label: 'About', href: `${homeHref}#about` },
        ...(toggles.show_principal !== false ? [{ label: "Principal's Desk", href: `${homeHref}#principal` }] : []),
        ...(toggles.show_courses !== false && (school.courses || []).length > 0 ? [{ label: 'Courses', href: `${homeHref}#courses` }] : []),
        ...(toggles.show_facilities !== false ? [{ label: 'Student Facilities', href: `${homeHref}#facilities` }] : []),
        { label: 'Hall of Fame', href: `${homeHref}#gallery` },
        { label: 'Contact', href: `${homeHref}#contact` }
    ];

    const socials = [
        { href: social.instagram, label: 'Instagram' },
        { href: social.facebook, label: 'Facebook' },
        { href: social.youtube, label: 'YouTube' }
    ].filter((s) => s.href);

    return (
        <footer
            style={themeStyle(website)}
            className="select-text border-t border-slate-200 bg-[#F7F9FC] pb-24 text-slate-700 md:pb-0"
        >
            <div className="mx-auto max-w-[1328px] px-4 pb-8 pt-12 sm:px-6 sm:pt-14">
                <div className="grid grid-cols-1 gap-9 border-b border-slate-200 pb-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
                    <div>
                        <div className="flex items-center gap-3">
                            <SchoolMark logoSrc={logoSrc} name={school.name} />
                            <h3 className="font-site-display text-lg font-bold leading-tight text-slate-900">{schoolName}</h3>
                        </div>
                        <p className="site-cfac-text mt-3 text-[11px] font-bold uppercase tracking-[0.14em]">
                            Associated Institution &bull; <span className="whitespace-nowrap">{school.code}</span>
                        </p>
                        {summary && (
                            <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-slate-600">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                                <span>{summary}</span>
                            </p>
                        )}
                        {socials.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-2">
                                {socials.map(({ href, label }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex min-h-[42px] items-center rounded-full border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950"
                                    >
                                        {label}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>

                    <div>
                        <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Navigate</h4>
                        <ul className="space-y-2.5 text-sm">
                            {links.map((l) => (
                                <li key={l.href}>
                                    <a href={l.href} className="text-slate-700 transition-colors hover:text-slate-950">{l.label}</a>
                                </li>
                            ))}
                            <li>
                                <AdmissionButton
                                    fallbackHref={`${homeHref}#admissions`}
                                    className="site-primary-text inline-flex items-center gap-2 text-left text-sm font-bold hover:underline"
                                >
                                    <LiveDot /> Admission Open
                                </AdmissionButton>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Student &amp; Parent Ecosystem</h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <a href={SITE_LINKS.portal} className="inline-flex items-center gap-2 font-semibold text-slate-800 hover:text-slate-950">
                                    <LogIn className="h-4 w-4" aria-hidden="true" /> Student Portal Login
                                </a>
                            </li>
                            <li>
                                <a href={SITE_LINKS.playStore} target="_blank" rel="noreferrer" aria-label="My CFAC App on Google Play" className="inline-block transition-transform hover:-translate-y-0.5">
                                    <img src={SITE_LINKS.playBadge} alt="Get My CFAC on Google Play" width={150} height={45} className="h-[45px] w-[150px]" />
                                </a>
                            </li>
                            <li className="space-y-1.5 pt-1 text-slate-600">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Helpdesk</p>
                                {school.contact_phone && (
                                    <a href={`tel:${school.contact_phone}`} className="flex items-center gap-2 hover:text-slate-950">
                                        <Phone className="h-3.5 w-3.5" aria-hidden="true" /> {school.contact_phone}
                                    </a>
                                )}
                                {school.contact_email && (
                                    <a href={`mailto:${school.contact_email}`} className="flex items-center gap-2 break-all hover:text-slate-950">
                                        <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {school.contact_email}
                                    </a>
                                )}
                            </li>
                        </ul>
                    </div>

                    <div>
                        <div className="site-matte rounded-2xl p-5">
                            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700">Powered by CFAC</p>
                            <img src={SITE_LINKS.cfacLockup} alt="Contemporary Foundation for Art and Craft" className="h-12 w-auto max-w-full object-contain" />
                            <p className="mt-3 text-xs leading-relaxed text-slate-600">
                                Curriculum, certification and the digital student ecosystem are powered by the Contemporary Foundation for Art and Craft (CFAC).
                            </p>
                            <a
                                href={SITE_LINKS.cfac}
                                target="_blank"
                                rel="noreferrer"
                                className="site-cfac-text mt-3 inline-flex items-center gap-1 text-xs font-bold hover:underline"
                            >
                                Visit CFAC.in <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-between gap-3 pt-6 text-left text-xs text-slate-500 sm:flex-row sm:items-center sm:gap-4">
                    <p className="leading-relaxed">
                        &copy; {year} {schoolName} &bull; CFAC Associate ID:{' '}
                        <span className="whitespace-nowrap font-semibold text-slate-700">{school.code}</span>
                    </p>
                    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold">
                        <li><Link href={`${basePath}/terms`} className="py-2 text-slate-600 hover:text-slate-950">Terms</Link></li>
                        <li><Link href={`${basePath}/privacy`} className="py-2 text-slate-600 hover:text-slate-950">Privacy</Link></li>
                        <li><Link href={`${basePath}/refunds`} className="py-2 text-slate-600 hover:text-slate-950">Refund Policy</Link></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export function PolicyPageShell({ school, website, basePath, title, children }) {
    const homeHref = basePath || '/';
    return (
        <div style={themeStyle(website)} className="flex min-h-screen select-text flex-col bg-[#FAF8F5] text-slate-900">
            <SiteNavbar school={school} website={website} basePath={basePath} />
            <main className="flex-1 px-4 py-10 sm:px-6 md:py-14">
                <div className="site-matte mx-auto max-w-3xl rounded-3xl p-6 sm:p-10">
                    <Link
                        href={homeHref}
                        className="mb-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950"
                    >
                        <span aria-hidden="true">&larr;</span> Back to {sanitizeAssociation(school.name)}
                    </Link>
                    <h1 className="mb-2 text-balance font-site-display text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h1>
                    <p className="mb-8 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                        {sanitizeAssociation(school.name)} &bull; CFAC Association ID:{' '}
                        <span className="whitespace-nowrap">{school.code}</span>
                    </p>
                    <div className="space-y-5 text-sm leading-relaxed text-slate-700">{children}</div>
                </div>
            </main>
            <SiteFooter school={school} website={website} basePath={basePath} />
        </div>
    );
}
