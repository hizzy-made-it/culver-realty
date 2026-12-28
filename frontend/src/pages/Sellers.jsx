import { Check } from "lucide-react";
import { Page, Reveal, StaggerGroup, StaggerItem } from "../components/motion";
import Seo from "../components/site/Seo";
import PageHero from "../components/site/PageHero";
import InquiryForm from "../components/site/InquiryForm";
import FaqList from "../components/site/FaqList";
import SELLERS_FAQS from "../content/sellers-faqs.json";
import { Link } from "react-router-dom";

const STEPS = [
    { title: "Strategic pricing", copy: "A data-informed price backed by street-level knowledge of Ormond Beach, Daytona, and Flagler — not a generic algorithm." },
    { title: "Marketing that shows", copy: "Professional presentation, photography, and exposure designed to protect your interests and maximize value." },
    { title: "Negotiation", copy: "Experienced, steady negotiation from first offer through inspection and appraisal." },
    { title: "Seamless closing", copy: "Clear communication at every step so closing day feels like a formality, not a hurdle." },
];

export default function Sellers() {
    return (
        <Page>
            <Seo
                title="Sell Your Home in Ormond Beach & Volusia | Culver Realty"
                description="Pricing, marketing, negotiation, and seamless closings across Volusia and Flagler Counties. Request a home valuation from Culver Realty & Property Management."
            />
            <PageHero
                eyebrow="For sellers"
                title="Selling well is a craft. We treat it that way."
                sub="Selling a property can be long and complicated — regardless of how good the market is. Whether you're a first-time seller or an experienced pro, our team will help you through every step, from pricing to marketing to finding your next home."
                video="/api/uploads/seed/video/sellers-canopy"
                poster="/api/uploads/seed/video/sellers-canopy-poster.jpg"
                alt="Driving beneath a canopy of live oaks toward the Intracoastal"
                testid="sellers-hero"
            />
            <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 md:py-24">
                <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {STEPS.map((s, i) => (
                        <StaggerItem key={s.title} className="h-full">
                            <div className="card-hover bg-white border border-navy/10 p-8 h-full" data-testid={`seller-step-${i}`}>
                                <p className="font-serif text-5xl text-gold-hover font-semibold">{String(i + 1).padStart(2, "0")}</p>
                                <h3 className="font-serif text-2xl font-semibold text-navy mt-4">{s.title}</h3>
                                <p className="text-sm text-slate-600 leading-relaxed mt-3">{s.copy}</p>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerGroup>
            </section>
            <section className="max-w-4xl mx-auto px-4 sm:px-8 py-4 md:py-8" data-testid="sellers-overview">
                <Reveal>
                    <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl tracking-tight font-medium text-navy">Preparing to sell your home in Ormond Beach or Volusia County</h2>
                    <p className="text-base text-slate-600 leading-relaxed mt-5">Request a no-obligation valuation. We'll look at recent sales around your neighborhood — and the details portals miss, like condition, upgrades, and street appeal.</p>
                    <p className="text-base text-slate-600 leading-relaxed mt-5">The valuation covers recent comparable sales and coastal market trends, and ends with a clear plan to list, if and when you're ready. Request a home valuation on this page or call 386.414.3445, and we'll follow up within one business day.</p>
                    <p className="text-base text-slate-600 leading-relaxed mt-5">
                        More from Culver Realty:{" "}
                        <Link to="/listings" className="text-navy font-semibold underline underline-offset-4" data-testid="sellers-listings-link">Sale listings: homes for sale</Link>
                        {" · "}
                        <Link to="/team" className="text-navy font-semibold underline underline-offset-4" data-testid="sellers-team-link">Meet the Culver Realty team</Link>
                        {" · "}
                        <Link to="/contact" className="text-navy font-semibold underline underline-offset-4" data-testid="sellers-contact-link">Contact Culver Realty</Link>
                    </p>
                </Reveal>
            </section>

            <FaqList heading="Selling questions" faqs={SELLERS_FAQS} testid="sellers-faq" />

            <section className="bg-sand-200 py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    <Reveal className="lg:col-span-6">
                        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl tracking-tight font-medium text-navy">
                            What's your home worth on today's coast?
                        </h2>
                        <p className="text-base text-slate-600 leading-relaxed mt-5">
                            Request a no-obligation valuation. We'll look at recent sales around your neighborhood —
                            and the details portals miss, like condition, upgrades, and street appeal.
                        </p>
                        <ul className="mt-6 space-y-3">
                            {["Recent comparable sales", "Coastal market trends", "A clear plan to list, if and when you're ready"].map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                                    <span className="inline-flex items-center justify-center w-6 h-6 bg-white text-seaglass shrink-0 mt-0.5">
                                        <Check size={13} />
                                    </span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                    <Reveal className="lg:col-span-6" delay={0.1}>
                        <div className="bg-white border border-navy/10 p-7 md:p-9 shadow-sm">
                            <InquiryForm
                                type="valuation"
                                title="Request a home valuation"
                                subtitle="Tell us about your property and we'll follow up within one business day."
                            />
                        </div>
                    </Reveal>
                </div>
            </section>
        </Page>
    );
}
