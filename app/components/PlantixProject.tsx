/* eslint-disable react/no-unescaped-entities */

import Image from "next/image";
import SiteNav from "./SiteNav";
import Footer from "./Footer";

const asset = "/plantiximages/";

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="plantix-detail"><p className="plantix-label">{label}</p><p>{children}</p></div>;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="plantix-section-title">{children}</h2>;
}

function Pillar({ number, title, description, image }: { number: string; title: string; description: string; image: string; }) {
  return <article className="plantix-pillar">
    <div className="plantix-phone-card">
      <Image src={`${asset}${image}`} alt="Plantix app screen" fill sizes="(max-width: 800px) 90vw, 30vw" />

    </div>
    <div className="plantix-pillar-copy"><h3>{number} / {title}</h3><p>{description}</p></div>
  </article>;
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="plantix-info-card"><h3>{title}</h3><p>{children}</p></div>;
}

export default function PlantixProject() {
  return <main className="plantix-page">
    <SiteNav project />

    <div className="plantix-content">
      <div className="plantix-hero-image"><Image src={`${asset}heroimage.png`} alt="Plantix mobile app screens" fill priority sizes="(max-width: 900px) 100vw, 1328px" /></div>
      <section className="plantix-intro"><h1>Taking the confusion out of daily plant care.</h1><p>Plantix is a dedicated mobile application designed to help plant lovers track, nurture, and maintain their houseplant collections. By combining a comprehensive plant catalog with intuitive schedule tracking, Plantix makes it simple for users to organize their indoor gardens and give every plant the precise care it needs.</p></section>

      <section className="plantix-details"><Detail label="Role">UI/UX Designer</Detail><Detail label="Duration">1 Month</Detail><Detail label="Deliverable">Mobile App</Detail><Detail label="Core Focus">Creating an easy-to-use plant catalog and smart care reminder system for plant owners.</Detail></section>

      <section className="plantix-challenge">
        <div className="plantix-feedback"><Image src={`${asset}User Feedback Image.png`} alt="User feedback about plant care" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div className="plantix-challenge-copy"><SectionTitle>The Challenge: Inconsistent care and scattered information.</SectionTitle><p>Owning indoor plants brings life to a home, but keeping them healthy often becomes overwhelming. Most plant owners struggle not from a lack of effort, but from scattered advice and easy-to-forget schedules.</p><div className="plantix-insight"><Image src={`bulb.svg`} alt="" width={32} height={32} /><p>I designed Plantix to streamline plant management into one organized, intuitive mobile hub by replacing guess-work with structured, easy-to-follow care routines.</p></div></div>
      </section>

      <section className="plantix-pillars"><SectionTitle>Three Pillars of Organized Plant Care.</SectionTitle><div className="plantix-pillar-grid"><Pillar number="01" title="Structured Plant Catalog" description="An accessible, searchable database that provides clear, visual guides for sunlight, watering frequency, temperature, and soil needs." image="piller1.png" /><Pillar number="02" title="Personal Garden Dashboard" description="A organized center where users register their owned plants, instantly viewing upcoming care tasks in one clean list." image="piller2.png" /><Pillar number="03" title="Smart Care Reminders" description="Timely notifications tailored to each specific plant’s schedule—ensuring watering, misting, and fertilizing are never missed." image="piller3.png"  /></div></section>

      <section className="plantix-execution"><SectionTitle>Designing for Habit Building &amp; Simplicity.</SectionTitle><p className="plantix-wide-copy">Research showed that users don't want long, scientific plant descriptions when checking their daily routines. They want fast, visual information they can act on in seconds.</p><div className="plantix-info-grid"><InfoCard title="Visual Icons over Heavy Text">Using clear visual badges (sun icons for light, water drops for hydration) to make plant requirements immediately scannable.</InfoCard><InfoCard title="Task-Centric Layout">Structuring the main home screen around today's actionable tasks so users know exactly what needs attention right away.</InfoCard></div></section>

      <section className="plantix-gallery"><SectionTitle>Design Execution &amp; Impact.</SectionTitle><div className="plantix-gallery-image"><Image src={`${asset}Gallery Section.png`} alt="Plantix app screen gallery" fill sizes="(max-width: 900px) 100vw, 1328px" /></div></section>
      <section className="plantix-impact"><InfoCard title="Frictionless Routine">Streamlined daily care checking to a fast, single-screen checklist.</InfoCard><InfoCard title="Scannable Information Architecture">Organized complex botanical care parameters into clean, icon-driven summary cards.</InfoCard><InfoCard title="Complete End-to-End Design">Delivered comprehensive screens covering onboarding, catalog exploration, plant profile management, and task notifications.</InfoCard></section>

      <section className="plantix-reflections"><SectionTitle>Reflections &amp; Future Horizon.</SectionTitle><div className="plantix-info-grid"><InfoCard title="Key Takeaway">Designing Plantix highlighted the importance of turning static informational content into actionable daily habits through thoughtful choice architecture.</InfoCard><InfoCard title="Future Roadmap">Exploring community features where users can share plant cuttings, swap propagation tips, or connect with local plant enthusiasts.</InfoCard></div></section>
      <Footer />
    </div>
  </main>;
}
