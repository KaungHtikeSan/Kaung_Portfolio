/* eslint-disable react/no-unescaped-entities */
import Image from "next/image";
import SiteNav from "./SiteNav";
import Footer from "./Footer";
import BreezeVideo from "./BreezeVideo";

const images = "/breeze/images/";
const optimizedImages = "/breeze/optimized/";
const videos = "/breeze/videos/optimized/";

function MediaCard({ src, alt, video = false, className = "", poster, priority = false }: { src: string; alt: string; video?: boolean; className?: string; poster?: string; priority?: boolean }) {
  return <div className={`breeze-media ${className}`}>{video ? <BreezeVideo src={`${videos}${src}`} poster={poster || `${optimizedImages}home.webp`} ariaLabel={alt} /> : <Image src={`${optimizedImages}${src}`} alt={alt} fill priority={priority} sizes="(max-width: 680px) 100vw, 50vw" />}</div>;
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="breeze-detail"><p className="breeze-label">{label}</p><p>{children}</p></div>;
}

function Phone({ src, alt }: { src: string; alt: string }) {
  return <div className="breeze-phone"><Image src={`${optimizedImages}${src}`} alt={alt} fill sizes="238px" /></div>;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="breeze-section-title">{children}</h2>;
}

function Feature({ number, title, description, video }: { number: string; title: string; description: string; video: string }) {
  return <article className="breeze-feature"><MediaCard src={video} alt={`${title} Breeze app flow`} video className="breeze-feature-media" /><div className="breeze-feature-copy"><h3>{number} / {title}</h3><p>{description}</p></div></article>;
}

function Metric({ value, title, children }: { value: string; title: string; children: React.ReactNode }) {
  return <article className="breeze-metric"><strong>{value}</strong><h3>{title}</h3><p>{children}</p></article>;
}

export default function BreezeProject() {
  return <main className="plantix-page breeze-page">
    <SiteNav project projectName="Breeze - Live More" />
    <div className="breeze-content">
      <MediaCard src="breeze_hero_image.webp" alt="Breeze event ticketing app shown on a phone" className="breeze-hero" priority />

      <section className="breeze-intro"><div><h1>Designing a simpler way to join local events.</h1><p>I conducted the design for Breeze, a mobile app built to help people discover and jump into local events without the usual checkout headaches. We wanted the experience to be as smooth as possible by allowing users to find an event, verify their spot, and get an instant digital ticket code in just a few taps.</p></div><div className="breeze-downloads"><p>Get App On</p><div><a className="breeze-download" href="https://play.google.com/store/apps/details?id=mm.com.tech_breeze.breeze&hl=en" target="_blank" rel="noreferrer"><Image src={`${images}GooglePlay.svg`} alt="" width={40} height={40} />Google Play</a><a className="breeze-download" href="https://apps.apple.com/us/app/breeze-live-more/id6751272000" target="_blank" rel="noreferrer"><Image src={`${images}Apple Store.svg`} alt="" width={40} height={40} />App Store</a></div></div></section>

      <section className="breeze-details"><Detail label="Role">Product Designer</Detail><Detail label="Team">iOS Developer<br />Android Developer<br />Frontend Engineer<br />Backend Engineer<br />Project Manager</Detail><Detail label="Duration">6 Months</Detail><Detail label="Deliverables">Mobile App<br />Admin Dashboard<br />Design System</Detail></section>

      <section className="breeze-split"><MediaCard src="opportunity_mockup.mp4" poster={`${optimizedImages}home.webp`} alt="Breeze onboarding flow" video className="breeze-large-media breeze-opportunity-media" /><div className="breeze-copy"><SectionTitle>The Opportunity: Choosing ease over complexity.</SectionTitle><p>As our team started mapping out the project, we noticed a lot of great digital ticketing tools popping up in the local market. It was an exciting shift, but it also showed us a clear area where we could help users: onboarding. Many existing options required people to jump through multiple identity hoops.</p><div className="breeze-insight"><Image src="/bulb.svg" alt="" width={32} height={32} /><p>We realized that the real win for our users would be unmatched simplicity.</p></div><p>We decided to look closely at our product backlog and prioritize making the setup process as brief and lightweight as possible. We wanted to give fans a fast track straight to their tickets, removing unnecessary friction while keeping the overall platform structured and secure.</p></div></section>

      <section className="breeze-section"><div className="breeze-section-intro"><SectionTitle>How We Balanced Simplicity and Safety</SectionTitle><p>To build a product that felt effortless but remained entirely reliable, we split our focus across three areas:</p></div><div className="breeze-feature-grid"><Feature number="01" title="Fast-Track Onboarding" video="onboard_mockup.mp4" description="We deferred heavy identity verification (KYC) for our initial launch to ensure zero checkout friction. To make onboarding quick yet memorable, we introduced automatic Zodiac Sign revealing based on date of birth—adding a personalized touch during profile setup without adding extra form steps." /><Feature number="02" title="Leaderboards" video="leaderboard_mockup.mp4" description="For sports, marathons, and competitive events, we built live Event Leaderboards. Attendees and participants can track real-time rankings and achievements directly within the app, turning a basic ticketing tool into an engaging, community-driven event experience." /><Feature number="03" title="Dynamic Policy Guardrails" video="policy_mockup.mp4" description="Like the unexpected disruptions at the recent Overflow Festival, our policies clearly establish strict code-of-conduct and cancellation safeguards. This keeps the platform legally protected and transparent without slowing down the user's checkout experience." /></div></section>

      <section className="breeze-split breeze-research"><div className="breeze-copy"><SectionTitle>Research over Assumptions</SectionTitle><p>To truly understand how ticketing breaks down, our team didn't just look at data. We went out into the field. We attended local events, stood at the gates, spoke face-to-face with independent organizers, and stayed closely tuned into live user complaints and feedback loops.</p><p>We discovered two major things from both sides of the marketplace:</p><div className="breeze-info-card"><h3>Target User Segment 01 / Customers</h3><p>The biggest stressor wasn't finding events. It was losing tickets during the high-demand checkout window. When a popular artist is in town, every second counts.</p></div><div className="breeze-info-card"><h3>Target User Segment 02 / Organizers</h3><p>They just wanted smooth, fast entry gates and packed venues. If their attendees got stuck at signup, ticket sales slowed down, directly hurting the event's success.</p></div></div><MediaCard src="comments.webp" alt="Customer feedback about Breeze" className="breeze-feedback" /></section>

      <section className="breeze-split breeze-checkout"><MediaCard src="checkout_mockup.mp4" poster={`${optimizedImages}ticket.webp`} alt="Breeze checkout flow" video className="breeze-large-media" /><div className="breeze-copy"><SectionTitle>Crafting an Intuitive Path to Checkout.</SectionTitle><p>We structured the interface around progressive disclosure by showing users only what they need to see exactly when they need to see it.</p><div className="breeze-steps"><Image src="/bulb.svg" alt="" width={32} height={32} /><strong>Select</strong><span>→</span><strong>Secure</strong><span>→</span><strong>Pay &amp; Confirm</strong></div></div></section>

      <section className="breeze-journey"><SectionTitle>The Core Ticket Journey.</SectionTitle><p>The heart of the consumer app is the ticket confirmation screen. We intentionally avoided visual clutter, keeping the design strictly minimal black-and-white. To enforce event exclusivity and prevent fraud, the ticket uses an app-only dynamic MMQR code. It removes the need for physical paper tickets entirely, making entry gate validation smooth and instant for the venue staff.</p></section>
      <section className="breeze-phone-grid"><div><Phone src="home.webp" alt="Breeze home screen" /></div><div><Phone src="ticket.webp" alt="Breeze ticket screen" /></div><div><Phone src="leaderboard.webp" alt="Breeze leaderboard screen" /></div></section>

      <section className="breeze-section breeze-metrics"><SectionTitle>Measuring What Matters.</SectionTitle><p>Now that Breeze is live in production, our priority is maintaining a healthy, balanced marketplace. Because we chose a streamlined onboarding approach for our launch rather than throwing up heavy verification walls, we look closely at three specific health signals to measure our success:</p><div className="breeze-metric-grid"><Metric value="92.4%" title="Customers">Only a 7.6% drop-off from ticket selection to final MMQR generation. Deferring heavy identity walls kept user momentum strong when seconds mattered during high-demand sales.</Metric><Metric value="100%" title="Policy Enforcement">By moving safety guardrails into our proactive Terms &amp; Conditions instead of forcing frontend friction on signup, we have maintained a secure community without compromising the fast checkout experience.</Metric><Metric value="&lt; 10 Mins" title="Back-Office Velocity">The average time it takes an event to go from an independent organizer's submission to live on the app feed. This quick turnaround lets organizers launch campaigns almost instantly.</Metric></div></section>

      <section className="breeze-reflections"><div><SectionTitle>Reflection &amp; Looking Ahead.</SectionTitle><p>Designing Breeze taught me how crucial it is to align technical capabilities, business sustainability, and real-world compliance rules. Treating my development team as true product partners allowed us to bypass complex hurdles and focus entirely on creating a lightweight, transparent product.</p></div><div><SectionTitle>What I Learned on Launch Day</SectionTitle><p>Seeing the app in the wild proved that getting live data early changes everything. Because we integrated advanced analytics like Sentry and Amplitude right at launch, we can observe live user behavior, monitor checkout paths, and catch operational anomalies in real time.</p></div></section>
      <Footer />
    </div>
  </main>;
}
