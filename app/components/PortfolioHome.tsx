import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Flower, Lock, ArrowUpRight } from "lucide-react";
import Footer from "./Footer";
import HomeNav from "./HomeNav";
import CopyEmailButton from "./CopyEmailButton";

type WorkItem = { title: string; image: string; className: string; row: number; comingSoon?: boolean; href?: string; external?: boolean };

const workItems: WorkItem[] = [
  { title: "Breeze - Live More", image: "/Work 1.png", className: "work-card--portrait", row: 1 },
  { title: "Donatio - A Transparent Platform for Donation", image: "/Work 2.png", className: "work-card--wide", row: 1 },
  { title: "nibnab Consulting - AI Integration", image: "/Work 3.png", className: "work-card--wide", row: 2, href: "https://nibnab.ai/consulting", external: true },
  { title: "Plantix - Community Project", image: "/Work 4.png", className: "work-card--portrait", row: 2 },
  { title: "BERY - Location Clothing", image: "/Work 5.png", className: "work-card--coming-soon work-card--portrait", comingSoon: true, row: 3 },
  { title: "Gardicraft - A Garden that Speaks for You", image: "/Work 6.png", className: "work-card--wide", row: 3, href: "https://www.gardicraft.link/", external: true },
];
const workRows = [workItems.slice(0, 2), workItems.slice(2, 4), workItems.slice(4, 6)];

const experienceItems = [
  { company: "Tech Breeze", dates: "Oct 2025 - Present", role: "Product Designer", description: "Joined a new product in an unfamiliar industry and quickly built domain knowledge through expert conversations, competitor research, and platform analysis. Worked closely with PMs and developers to align different perspectives, then designed and delivered the MVP across mobile and web within 6 months, covering core features, admin workflows, customer journeys, and key edge cases." },
  { company: "Digital Copilot", dates: "Nov 2024 - Sep 2025", role: "UIUX Designer", description: "Designed a web app for children, where traditional design approaches required a more behavior-focused perspective. Observed children with a teammate and studied patterns from similar products to understand their needs, then translated those insights into a user-friendly experience designed specifically for younger users." },
  { company: "SaMap Organization", dates: "Oct 2024 - Mar 2024", role: "Part-time UIUX Designer", description: "Conducted my first real-world user research by reaching out to users through surveys and direct conversations, turning feedback into actionable product insights. Used these findings to create a detailed Product Requirements Document (PRD) with clear recommendations and next steps before the project was later paused due to external circumstances." },
  { company: "Myanmar Software Integrated Solutions", dates: "Feb 2024 - Jul 2024", role: "Junior UIUX Designer", description: "Started my design career by learning how agency workflows, client projects, and team collaboration work in a real-world environment. Worked closely with senior designers to understand the process and contributed UI/UX work across multiple client projects, building a strong foundation in practical product and interface design." },
];

function SectionHeading({ children, lineFirst = false }: { children: React.ReactNode; lineFirst?: boolean }) {
  return <div className={`section-heading ${lineFirst ? "section-heading--line-first" : ""}`}>{lineFirst && <span className="section-heading__line" />}<Flower aria-hidden="true" size={18} strokeWidth={1.5} /><span>{children}</span>{!lineFirst && <span className="section-heading__line" />}</div>;
}

function WorkCard({ title, image, className, comingSoon, href: itemHref, external }: WorkItem) {
  const projectHref = title.startsWith("Breeze") ? "/breeze" : title.startsWith("Donatio") ? "/donatio" : "/plantix";
  const href = itemHref ?? (title.startsWith("Breeze") || title.startsWith("Plantix") || title.startsWith("Donatio") ? projectHref : undefined);
  return <article className={`work-card ${className}`}>
    <Image className="work-card__image" src={image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" />
    <div className="work-card__title"><span className="work-card__title-blur" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /></span>{href ? (external ? <a href={href} target="_blank" rel="noreferrer"><span>{title}</span><ArrowUpRight aria-hidden="true" size={24} strokeWidth={1.5} /></a> : <Link href={href}><span>{title}</span><ArrowUpRight aria-hidden="true" size={24} strokeWidth={1.5} /></Link>) : <><span>{title}</span><ArrowUpRight aria-hidden="true" size={24} strokeWidth={1.5} /></>}</div>
    {comingSoon ? <div className="work-card__overlay"><div className="coming-soon-icon"><Lock aria-hidden="true" size={28} strokeWidth={1.5} /></div><p>Coming soon. It’ll appear when live.</p></div> : null}
  </article>;
}

export default function PortfolioHome() {
  return <main className="portfolio-shell">
    <HomeNav />

    <section className="hero" id="top">
      <div className="hero__intro"><h1>Kaung Htike San</h1><p className="hero__summary">I’m a Product Designer turning multi-layered product challenges into simple, scannable, and delightful digital experiences.</p><div className="hero__actions"><a className="pill-button pill-button--primary" href="https://www.linkedin.com/in/kaung-htike-san-61192125a/" target="_blank" rel="noreferrer">LinkedIn <ChevronRight aria-hidden="true" size={20} /></a><CopyEmailButton /></div></div>
      <div className="hero__visual"><Image src="/Hero Image.png" alt="Abstract product design collage" fill priority sizes="(max-width: 900px) 100vw, 50vw" /></div>
    </section>

    <section className="selected-work" id="selected-work"><SectionHeading>Selected Work</SectionHeading><div className="work-grid">{workRows.map((row, index) => <div className={`work-row work-row--${index === 1 ? "reverse" : "standard"}`} key={row[0].title}>{row.map((item) => <WorkCard key={item.title} {...item} />)}</div>)}</div></section>
    <section className="experience" id="experience"><SectionHeading lineFirst>Experience</SectionHeading><div className="experience-list">{experienceItems.map((item) => <article className="experience-item" key={item.company}><div className="experience-item__meta"><div><h3>{item.company}</h3><p className="experience-item__dates">{item.dates}</p></div><p className="experience-item__role">{item.role}</p></div><p className="experience-item__description">{item.description}</p></article>)}</div></section>
    <section className="contact-section" id="contact"><h2>Ready to Collab?</h2><div className="contact-info"><div><p>Email</p><a href="mailto:kaunghtikes726@gmail.com">kaunghtikes726@gmail.com</a></div><div><p>Phone</p><a href="tel:+959970219392">09970219392</a></div></div></section>
    <Footer />
  </main>;
}
