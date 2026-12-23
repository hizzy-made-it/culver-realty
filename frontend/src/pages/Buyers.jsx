import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Page, Reveal, StaggerGroup, StaggerItem } from "../components/motion";
import Seo from "../components/site/Seo";
import PageHero from "../components/site/PageHero";
import { BRAND } from "../lib/site";

const POINTS = [
    "Local guidance on every neighborhood from Ormond-by-the-Sea to Plantation Bay",
    "Early insight into homes before they reach the big portals",
    "Clear counsel on pricing, inspections, insurance, and coastal considerations",
    "Skilled negotiation and a calm path from contract to closing",
];

export default function Buyers() {
    return (
        <Page>
            <Seo
                title="Buy a Home in Ormond Beach & Volusia County | Culver Realty"
                description="First-home and move-up buyers in Volusia and Flagler Counties trust Culver Realty for local expertise and honest guidance. Call 386.414.3445."
            />
            <PageHero
                eyebrow="For buyers"
                title="Buying a home in Ormond Beach or Volusia County"
                sub="Tell us where you want to live, what you want to spend each month and when you need to move. We help buyers compare homes across Volusia and Flagler counties."
                video="/api/uploads/seed/video/buyers-coast"
                poster="/api/uploads/seed/video/buyers-coast-poster.jpg"
                alt="Aerial view of the Ormond Beach coastline"
                testid="buyers-hero"
            />
            <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <Reveal className="lg:col-span-6">
                    <div className="aspect-[4/3] overflow-hidden">
                        <img src="/api/uploads/seed/extra-home-2.jpg" alt="Coastal Florida home" className="w-full h-full object-cover" loading="lazy" />
                    </div>
                </Reveal>
                <Reveal className="lg:col-span-6" delay={0.1}>
                    <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl tracking-tight font-medium text-navy">How Culver helps buyers</h2>
                    <p className="text-base text-slate-600 leading-relaxed mt-5">
                        We've helped buyers relocating from New York, New Jersey, Connecticut, Canada, and Europe — and
                        neighbors moving across town. Our involvement in this community means we often see new
                        opportunities before they're even announced.
                    </p>
                    <StaggerGroup className="mt-7 space-y-4" stagger={0.06} role="list">
                        {POINTS.map((point) => (
                            <StaggerItem key={point} className="flex items-start gap-3 text-sm text-slate-700" role="listitem">
                                <span className="inline-flex items-center justify-center w-6 h-6 bg-seaglass-muted text-seaglass shrink-0 mt-0.5">
                                    <Check size={13} />
                                </span>
                                {point}
                            </StaggerItem>
                        ))}
                    </StaggerGroup>
                    <div className="flex flex-wrap gap-4 mt-9">
                        <Link to="/listings" data-testid="buyers-browse-button" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-navy text-bone text-sm font-semibold tracking-wider uppercase hover:bg-navy-surface active:scale-[0.98] transition-all min-h-[44px]">
                            Browse listings <ArrowRight size={15} />
                        </Link>
                        <a href={BRAND.phoneHref} data-testid="buyers-call-button" className="inline-flex items-center justify-center px-7 py-3.5 border border-navy text-navy text-sm font-semibold tracking-wider uppercase hover:bg-navy hover:text-bone transition-all min-h-[44px]">
                            Call {BRAND.phone}
                        </a>
                    </div>
                    <h2 className="font-serif text-2xl font-medium text-navy mt-8">What to compare before a showing</h2>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">Comparing a condo in Daytona Beach Shores with a house in Ormond Beach? Put both on a monthly budget. Include insurance estimates for each address, property taxes and association dues alongside your loan payment.</p>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">For a condo, ask what the dues cover and whether any assessments are planned. For a house, ask when the roof was replaced and what maintenance records are available. Bring your questions and the listing address to your first conversation.</p>
                    <div className="mt-4 flex flex-wrap gap-x-5">
                        <Link to="/contact" className="inline-flex items-center min-h-[44px] text-sm font-medium text-navy underline underline-offset-4">Ask about a showing</Link>
                        <Link to="/rentals" className="inline-flex items-center min-h-[44px] text-sm font-medium text-navy underline underline-offset-4">Explore rentals while you look</Link>
                    </div>
                </Reveal>
            </section>
        </Page>
    );
}
