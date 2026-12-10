"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { OverloadGallery, BlackSiteGallery, FireflyGallery, HamsterballinGallery, KillTheMakersGallery, PitStopGallery, QuakeSplitGallery } from "./black-site-gallery";
import { useLanguage } from "./i18n";
import { LanguageSwitcher } from "./language-switcher";
import { MobileHeader } from "./mobile-header";
import { projects } from "./projects-data";

export { projects } from "./projects-data";

const detailAssets: Record<string, string[]> = {
  overload: ["/overload/image1.jpg", "/overload/image2.jpg", "/overload/image3.jpg", "/overload/image4.jpg"],
  hamsterballin: ["/hamsterballin-details/image1.png", "/hamsterballin-details/image2.png", "/hamsterballin-details/image3.jpeg", "/hamsterballin-details/image4.png", "/hamsterballin-details/image5.png"],
  firefly: ["/firefly-details/image1.jpeg", "/firefly-details/image2.jpeg", "/firefly-details/image3.jpeg", "/firefly-details/image4.jpeg", "/firefly-details/image5.jpeg", "/firefly-details/image6.jpeg"],
  blacksite: ["/black-site-details/image1.jpeg", "/black-site-details/image2.jpeg", "/black-site-details/image3.jpeg", "/black-site-details/image4.jpeg", "/black-site-details/image5.jpeg", "/black-site-details/image6.jpeg", "/black-site-details/image7.jpeg"],
  "kill-the-makers": ["/kill-the-makers-detail/image1.jpeg", "/kill-the-makers-detail/image2.jpeg", "/kill-the-makers-detail/image3.jpeg", "/kill-the-makers-detail/image4.jpeg", "/kill-the-makers-detail/image5.jpeg", "/kill-the-makers-detail/image6.jpeg", "/kill-the-makers-detail/image7.jpeg"],
  "pit-stop": ["/pit-stop-details/image1.jpeg", "/pit-stop-details/image2.jpeg", "/pit-stop-details/image3.jpeg", "/pit-stop-details/image4.jpeg", "/pit-stop-details/image5.gif", "/pit-stop-details/image7.jpeg", "/pit-stop-details/image6.jpeg", "/pit-stop-details/image8.jpeg"],
  "quake-3-the-split": ["/quake-3-details/image1.png", "/quake-3-details/image2.jpeg", "/quake-3-details/image3.jpeg", "/quake-3-details/image4.jpeg", "/quake-3-details/image5.jpeg", "/quake-3-details/image6.jpeg"]
};

const heroAssets: Record<string, string> = {
  overload: "/overload/image9.jpg",
  hamsterballin: "/hamsterballin-hero.png",
  firefly: projects[1].image,
  blacksite: projects[2].image,
  "kill-the-makers": "/kill-the-makers-hero-wide.png",
  "pit-stop": projects[4].image,
  "quake-3-the-split": projects[5].image
};

const levelOverviewAssets: Record<string, { src: string; label?: "exterior" | "interior" }[]> = {
  blacksite: [{ src: "/level-overviews/black-site-overview.png" }],
  "pit-stop": [{ src: "/level-overviews/pit-stop-overview.jpg" }],
  firefly: [
    { src: "/level-overviews/firefly-exterior-overview.png", label: "exterior" },
    { src: "/level-overviews/firefly-interior-overview.png", label: "interior" }
  ],
  "quake-3-the-split": [{ src: "/level-overviews/quake-3-map-overview.jpg" }]
};

function DocumentMetadata({ activePath }: { activePath: string }) {
  const { dictionary } = useLanguage();
  const content = dictionary as any;
  const slug = activePath.startsWith("/projects/") ? activePath.split("/").pop() : "";
  const source = slug ? content.projects[slug] : activePath === "/about" ? content.about : activePath === "/resume" ? content.resume : activePath === "/contact" ? content.contact : activePath === "/projects" ? content.projectsIndex : content.home;
  useEffect(() => {
    document.title = source.metaTitle || content.site.title;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.setAttribute("name", "description");
      document.head.appendChild(description);
    }
    description.setAttribute("content", source.metaDescription || content.site.description);
  }, [content, source]);
  return null;
}

export function SiteShell({ children, activePath = "/" }: { children: ReactNode; activePath?: string }) {
  const { dictionary } = useLanguage();
  const content = dictionary as any;
  const active = (path: string) => activePath === path ? "active" : "";
  const visibleProjects = projects.filter((project) => !project.underConstruction).map((project) => ({ slug: project.slug, number: project.number, title: content.projects[project.slug].title }));
  const projectGroups = [
    { label: content.nav.teamProjects, projects: visibleProjects.filter((project) => project.slug === "kill-the-makers" || project.slug === "hamsterballin") },
    { label: content.nav.individualProjects, projects: visibleProjects.filter((project) => project.slug === "firefly" || project.slug === "blacksite" || project.slug === "pit-stop" || project.slug === "quake-3-the-split" || project.slug === "overload") }
  ];
  const groupActive = (group: (typeof projectGroups)[number]) => group.projects.some((project) => activePath === `/projects/${project.slug}`) ? "active" : "";
  return <div className="site-shell">
    <DocumentMetadata activePath={activePath} />
    <header className="site-header desktop-header">
      <nav className="main-nav" aria-label={content.nav.home}>
        <Link className={active("/")} href="/">{content.nav.home}</Link>
        {projectGroups.map((group) => <div className="project-nav" key={group.label}><span className={`project-trigger ${groupActive(group)}`}>{group.label}</span><div className="project-menu">{group.projects.map((project) => <Link key={project.slug} href={`/projects/${project.slug}`}><small>{project.number}</small>{project.title}</Link>)}</div></div>)}
        <Link className={active("/about")} href="/about">{content.nav.about}</Link><Link className={active("/resume")} href="/resume">{content.nav.resume}</Link><Link className={active("/contact")} href="/contact">{content.nav.contact}</Link>
      </nav>
      <Link className="brand" href="/" aria-label={content.site.name}><span>RUICHI LI</span></Link>
      <div className="header-socials" aria-label={content.nav.contact}><LanguageSwitcher /><a href="mailto:ruichil1030@gmail.com" aria-label={content.actions.email}>✉</a><a href="https://www.linkedin.com/in/ruichi-li-9903372b1/" target="_blank" rel="noreferrer" aria-label={content.actions.linkedin}>in</a></div>
    </header>
    <MobileHeader activePath={activePath} projectGroups={projectGroups} />
    <main>{children}</main>
    <footer className="site-footer"><div className="footer-links"><Link href="/">{content.footer.home}</Link><Link href="/contact">{content.footer.contact}</Link><Link href="/about">{content.footer.about}</Link></div></footer>
  </div>;
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const { dictionary } = useLanguage();
  const content = (dictionary as any).projects[project.slug];
  const card = <><img src={project.image} alt={content.coverAlt} /><div className="project-card-shade" />{project.underConstruction && <div className="construction-label">{(dictionary as any).labels.underConstruction}</div>}<div className="project-top"><span>{project.number}</span><span>{content.engine}</span></div><div className="project-bottom"><p>{content.role}</p><h3>{content.title}</h3>{!project.underConstruction && <span className="card-arrow">↗</span>}</div></>;
  return project.underConstruction ? <div className="project-card project-card-disabled">{card}</div> : <Link className="project-card" href={`/projects/${project.slug}`}>{card}</Link>;
}

export function HomePage() { return <SiteShell activePath="/"><HomeContent /></SiteShell>; }
function HomeContent() { const { dictionary } = useLanguage(); const content = dictionary as any; const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug); const personalProjects = ["firefly", "pit-stop", "quake-3-the-split", "blacksite", "overload"].map(projectBySlug).filter((project): project is (typeof projects)[number] => Boolean(project)); const teamProjects = ["hamsterballin", "kill-the-makers"].map(projectBySlug).filter((project): project is (typeof projects)[number] => Boolean(project)); const projectGroup = (title: string, items: (typeof projects)[number][]) => <section className="home-project-group"><h2 className="home-project-heading">{title}</h2><div className="project-grid home-project-grid">{items.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></section>; return <><section className="home-intro"><p className="eyebrow">{content.home.eyebrow}</p></section><section className="work-section" id="work">{projectGroup(content.home.personalProjects, personalProjects)}{projectGroup(content.home.teamProjects, teamProjects)}</section></>; }

export function ProjectsPage() { const { dictionary } = useLanguage(); const content = dictionary as any; return <SiteShell activePath="/projects"><section className="page-intro"><span className="eyebrow">{content.projectsIndex.eyebrow}</span><h1>{content.projectsIndex.headline}<br /><em>{content.projectsIndex.headlineEmphasis}</em></h1><p>{content.projectsIndex.description}</p></section><section className="project-index">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</section></SiteShell>; }

export function ProjectPage({ project }: { project: (typeof projects)[number] }) { return <SiteShell activePath={`/projects/${project.slug}`}><ProjectDetail slug={project.slug} /></SiteShell>; }

function ProjectDetail({ slug }: { slug: string }) {
  const { dictionary } = useLanguage();
  const content = dictionary as any;
  const project = content.projects[slug];
  if (!project?.description) return null;
  const media = slug === "overload" ? <img className="blacksite-about-video" src="/overload/overview.jpg" alt={project.mediaAlt} /> : slug === "firefly" ? <img className="blacksite-about-video" src="/firefly-video-placeholder.png" alt={project.mediaAlt} /> : slug === "quake-3-the-split" ? <img className="blacksite-about-video" src={heroAssets[slug]} alt={project.mediaAlt} /> : <video className="blacksite-about-video" controls playsInline preload="metadata" poster={slug === "blacksite" ? "/LiR_HL2_DesignGoals-poster.jpg" : slug === "kill-the-makers" ? "/kill-the-makers-main-capsule.png" : slug === "pit-stop" ? heroAssets[slug] : "/hamsterballin-trailer-poster.png"}><source src={slug === "blacksite" ? "/LiR_HL2_DesignGoals.mp4" : slug === "kill-the-makers" ? "/kill-the-makers-trailer.mp4" : slug === "pit-stop" ? "/pit-stop-trailer.mp4" : "/hamsterballin-gameplay-trailer.mp4"} type="video/mp4" />{content.labels.browserVideoUnsupported}</video>;
  const infoLabels = [content.labels.positions, content.labels.engine, content.labels.platform, content.labels.development];
  const projectDownloads: Record<string, { href: string; filename?: string; external?: boolean }> = {
    overload: { href: "https://steamcommunity.com/sharedfiles/filedetails/?id=3836424283", external: true },
    hamsterballin: { href: "https://store.steampowered.com/app/4319370/Hamsterballin/", external: true },
    "kill-the-makers": { href: "/downloads/KilltheMaker_launch.zip", filename: "KilltheMaker_launch.zip" },
    blacksite: { href: "/downloads/Black%20Site.zip", filename: "Black Site.zip" },
    firefly: { href: "/downloads/Firefly.zip", filename: "Firefly.zip" },
    "pit-stop": { href: "/downloads/PitStop.zip", filename: "PitStop.zip" },
    "quake-3-the-split": { href: "/downloads/Quake3.zip", filename: "Quake3.zip" }
  };
  const projectDownload = projectDownloads[slug];
  const projectActionLabels: Record<string, string> = {
    overload: project.workshopLabel,
    hamsterballin: content.actions.steamLink,
    "kill-the-makers": content.actions.gameDownload,
    firefly: content.actions.modDownload,
    blacksite: content.actions.levelDownload,
    "pit-stop": content.actions.levelDownload,
    "quake-3-the-split": content.actions.mapDownload
  };
  const projectAccess = <><span>{content.actions.projectAccessHint}</span><strong>{projectActionLabels[slug] ?? content.actions.projectAccess}</strong><i aria-hidden="true">↗</i></>;
  const overviewLabel = slug === "quake-3-the-split" ? content.labels.mapOverview : content.labels.levelOverview;
  let imageIndex = 0;
  return <><section className="project-hero blacksite-hero"><img src={heroAssets[slug]} alt={project.coverAlt} /><div className="project-hero-shade" /><div className="project-hero-copy"><span className="eyebrow">{project.number} / {project.engine}</span><h1>{project.title}</h1><p>{project.heroDescription}</p></div>{projectDownload ? <a className="project-hero-action" href={projectDownload.href} download={projectDownload.external ? undefined : projectDownload.filename} target={projectDownload.external ? "_blank" : undefined} rel={projectDownload.external ? "noreferrer" : undefined}>{projectAccess}</a> : null}</section><div className={`blacksite-page ${slug}-page`}>
    <section className="blacksite-overview"><div className="blacksite-about-media">{media}</div><dl>{project.info.map((values: string[], index: number) => <div key={infoLabels[index]}><dt>{infoLabels[index]}</dt><dd>{values.map((value) => <span key={value}>{value}<br /></span>)}</dd></div>)}</dl></section>
    <section className="blacksite-section"><span className="eyebrow">{content.labels.description}</span><p className="blacksite-lead">{project.description.lead}</p>{project.description.paragraphs.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}</section>
    <section className="blacksite-section"><span className="eyebrow">{content.labels.designGoals}</span><div className="blacksite-goals">{project.goals.map((goal: any, index: number) => <article key={goal.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{goal.title}</h3><p>{goal.body}</p></article>)}</div></section>{levelOverviewAssets[slug] && <section className="blacksite-section level-overview-section"><span className="eyebrow">{overviewLabel}</span><div className="level-overview-list">{levelOverviewAssets[slug].map((overview) => <figure className="level-overview-item" key={overview.src}><img className="level-overview-map" src={overview.src} alt={`${project.title} ${overview.label ? content.labels[overview.label] : overviewLabel}`} />{overview.label && <figcaption>{content.labels[overview.label]}</figcaption>}</figure>)}</div></section>}
    <section className="blacksite-section"><span className="eyebrow">{content.labels.designDetails}</span><div className="blacksite-detail-copy">{project.details.map((item: any, index: number) => { if (item.type === "heading") return <h3 key={`${item.text}-${index}`}>{item.text}</h3>; if (item.type === "image") { const src = detailAssets[slug][imageIndex++]; return <img key={`${item.alt}-${index}`} className={slug === "kill-the-makers" ? "kill-makers-detail-image" : "blacksite-detail-image"} src={src} alt={item.alt} />; } return <p key={`${item.text}-${index}`}>{item.text}</p>; })}</div></section>
    <section className="blacksite-section blacksite-postmortem"><span className="eyebrow">{content.labels.postmortem}</span><div className="postmortem-grid">{project.postmortem.map((card: any) => <article key={card.title}><h3>{card.title}</h3><ul>{card.items.map((item: string) => <li key={item}>{item}</li>)}</ul></article>)}</div></section>
    <section className="blacksite-section blacksite-gallery-section"><span className="eyebrow">{content.labels.gallery}</span><ProjectGallery slug={slug} /></section>
  </div></>;
}

function ProjectGallery({ slug }: { slug: string }) { if (slug === "overload") return <OverloadGallery />; if (slug === "blacksite") return <BlackSiteGallery />; if (slug === "kill-the-makers") return <KillTheMakersGallery />; if (slug === "hamsterballin") return <HamsterballinGallery />; if (slug === "pit-stop") return <PitStopGallery />; if (slug === "quake-3-the-split") return <QuakeSplitGallery />; return <FireflyGallery />; }

export function AboutPage() { return <SiteShell activePath="/about"><AboutContent /></SiteShell>; }
function AboutContent() { const { dictionary } = useLanguage(); const content = (dictionary as any).about; const actions = (dictionary as any).actions; return <><section className="about-custom-hero"><div><span className="eyebrow">{content.eyebrow}</span><h1>{content.headline}</h1></div><img src="/about-richard.jpg" alt={content.portraitAlt} /></section><section className="about-custom-story"><div className="about-custom-copy"><span className="eyebrow">{content.playerEyebrow}</span>{content.paragraphs.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}<h2>{content.statement}<br /><em>{content.statementEmphasis}</em></h2></div><figure><img src="/about-handhelds.jpg" alt={content.handheldAlt} /></figure></section><section className="about-custom-interests"><article><span className="eyebrow">{content.racingEyebrow}</span><h2>{content.racingTitle}<br /><em>{content.racingEmphasis}</em></h2><p>{content.racingText}</p></article><article><span className="eyebrow">{content.esportsEyebrow}</span><h2>{content.esportsTitle}<br /><em>{content.esportsEmphasis}</em></h2><p>{content.esportsText}</p></article></section><section className="about-custom-close"><span className="eyebrow">{content.closeEyebrow}</span><p>{content.closeText}</p><a className="text-link" href="mailto:ruichil1030@gmail.com">{actions.getInTouch} <span>↗</span></a></section></>; }

export function ResumePage() { return <SiteShell activePath="/resume"><ResumeContent /></SiteShell>; }
function ResumeContent() { const { dictionary, locale } = useLanguage(); const content = (dictionary as any).resume; const actions = (dictionary as any).actions; const resumeFile = locale === "zh" ? "/Ruichi-Li-Resume-ZH.pdf" : "/Ruichi-Li-Resume.pdf"; const resumeFilename = locale === "zh" ? "李瑞驰简历.pdf" : "Ruichi-Li-Resume.pdf"; return <section className="resume-page"><header className="resume-header"><div className="resume-identity"><img src="/pfp2.png" alt={content.name} /><div className="resume-name"><h1>{content.name}</h1></div><a className="resume-download" href={resumeFile} download={resumeFilename}>{actions.downloadResume} <span>↓</span></a></div><p>{content.role}</p><p>{content.contact} <a href="mailto:ruichil1030@gmail.com">ruichil1030@gmail.com</a> | <a href="https://www.linkedin.com/in/ruichi-li-9903372b1/" target="_blank" rel="noreferrer">LinkedIn</a></p></header>{content.sections.map((section: any) => <section className="resume-section" key={section.title}><h2>{section.title}</h2>{section.entries.map((entry: any) => <article className="resume-entry" key={entry.title}><div className="resume-entry-title"><h3>{entry.title}</h3><span>{entry.tag}</span></div>{entry.strong && <strong>{entry.strong}{entry.date && <i>{entry.date}</i>}</strong>}{entry.paragraphs.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}</article>)}</section>)}<section className="resume-section"><h2>{content.skillsTitle}</h2><div className="resume-skills-copy">{content.skills.map(([label, value]: [string, string]) => <p key={label}><strong>{label}</strong> {value}</p>)}</div></section></section>; }

export function ContactPage() { return <SiteShell activePath="/contact"><ContactContent /></SiteShell>; }
function ContactContent() { const { dictionary } = useLanguage(); const content = (dictionary as any).contact; const actions = (dictionary as any).actions; return <section className="contact-page"><div className="contact-content"><h1>{content.title}</h1><p>{content.description}</p><a className="contact-email" href="mailto:ruichil1030@gmail.com">ruichil1030@gmail.com</a><a className="contact-phone" href={content.phoneHref}>{content.phone}</a><div className="contact-meta"><a href="mailto:ruichil1030@gmail.com" aria-label={actions.email}>✉</a><a href="https://www.linkedin.com/in/ruichi-li-9903372b1/" target="_blank" rel="noreferrer" aria-label={actions.linkedin}>in</a></div></div></section>; }
