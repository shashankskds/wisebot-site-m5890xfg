import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <>
      
      <section className="hero-landing-shell reveal reveal-delay-1">
        <div className="hero-landing">
          <div className="hero-copy reveal">
            <h1 className="hero-headline">Recreate</h1>
            <p className="lead">Recreate helps facing copy only. Include a new hero section, AI offerings/value propositions,… get answers, take action, and move forward with AI.</p>
            <div className="actions">
              <ButtonLink href="#" size="lg">Get started</ButtonLink>
              <ButtonLink variant="outline" href="#" size="lg">Learn more</ButtonLink>
            </div>
          </div>
          <div className="hero-offer-grid">
            <Card className="hero-offer-mini-card reveal">
                <CardContent className="hero-offer-mini-content">
                  <p className="hero-offer-title">Core capability</p>
                  <div className="hero-offer-shimmer-lines" aria-hidden="true">
                    <span className="hero-offer-shimmer hero-offer-shimmer-a" />
                    <span className="hero-offer-shimmer hero-offer-shimmer-b" />
                  </div>
                  <p className="hero-offer-body">Deliver value quickly with clear, focused workflows.</p>
                </CardContent>
              </Card>
              <Card className="hero-offer-mini-card reveal reveal-delay-1">
                <CardContent className="hero-offer-mini-content">
                  <p className="hero-offer-title">Easy adoption</p>
                  <div className="hero-offer-shimmer-lines" aria-hidden="true">
                    <span className="hero-offer-shimmer hero-offer-shimmer-a" />
                    <span className="hero-offer-shimmer hero-offer-shimmer-b" />
                  </div>
                  <p className="hero-offer-body">Get started without heavy setup or custom engineering.</p>
                </CardContent>
              </Card>
              <Card className="hero-offer-mini-card reveal reveal-delay-2">
                <CardContent className="hero-offer-mini-content">
                  <p className="hero-offer-title">Measurable outcomes</p>
                  <div className="hero-offer-shimmer-lines" aria-hidden="true">
                    <span className="hero-offer-shimmer hero-offer-shimmer-a" />
                    <span className="hero-offer-shimmer hero-offer-shimmer-b" />
                  </div>
                  <p className="hero-offer-body">Track progress with outcomes that matter to your team.</p>
                </CardContent>
              </Card>
              <Card className="hero-offer-mini-card reveal reveal-delay-2">
                <CardContent className="hero-offer-mini-content">
                  <p className="hero-offer-title">Trusted operations</p>
                  <div className="hero-offer-shimmer-lines" aria-hidden="true">
                    <span className="hero-offer-shimmer hero-offer-shimmer-a" />
                    <span className="hero-offer-shimmer hero-offer-shimmer-b" />
                  </div>
                  <p className="hero-offer-body">Run with guardrails, audit trails, and reliable controls.</p>
                </CardContent>
              </Card>
          </div>
        </div>
      </section>
      <section className="section section-alt reveal">
        <h2 className="section-header">Who it&apos;s for</h2>
        <div className="audience-grid">
          <Card className="audience-segment-card reveal">
                <CardContent className="audience-segment-content">
                  <p className="audience-segment-title">facing copy only. Include a new hero section, AI offerings/value propositions, and a clear CTA.</p>
                  <div className="hero-offer-shimmer-lines" aria-hidden="true">
                    <span className="hero-offer-shimmer hero-offer-shimmer-a" />
                  </div>
                  <p className="audience-segment-body">Purpose-built experiences for facing copy only. include a new hero section, ai offerings/value propositions, and a clear cta..</p>
                </CardContent>
              </Card>
          <Card className="audience-segment-card reveal reveal-delay-1">
                <CardContent className="audience-segment-content">
                  <p className="audience-segment-title">Customers</p>
                  <div className="hero-offer-shimmer-lines" aria-hidden="true">
                    <span className="hero-offer-shimmer hero-offer-shimmer-a" />
                  </div>
                  <p className="audience-segment-body">Self-serve answers and faster resolutions at scale.</p>
                </CardContent>
              </Card>
          <Card className="audience-segment-card reveal reveal-delay-2">
                <CardContent className="audience-segment-content">
                  <p className="audience-segment-title">Support teams</p>
                  <div className="hero-offer-shimmer-lines" aria-hidden="true">
                    <span className="hero-offer-shimmer hero-offer-shimmer-a" />
                  </div>
                  <p className="audience-segment-body">Collaborate with shared context, policies, and audit trails.</p>
                </CardContent>
              </Card>
          <Card className="audience-segment-card reveal reveal-delay-2">
                <CardContent className="audience-segment-content">
                  <p className="audience-segment-title">Operations</p>
                  <div className="hero-offer-shimmer-lines" aria-hidden="true">
                    <span className="hero-offer-shimmer hero-offer-shimmer-a" />
                  </div>
                  <p className="audience-segment-body">Govern workflows with controls your organization can trust.</p>
                </CardContent>
              </Card>
        </div>
      </section>
      <section className="section reveal">
        <h2 className="section-header">Features</h2>
        <div className="feature-grid">
          <Card><CardHeader><CardTitle>Core capability</CardTitle></CardHeader><CardContent><ul className="prose-list"><li>Deliver value quickly with clear, focused workflows.</li></ul></CardContent></Card>
          <Card><CardHeader><CardTitle>Easy adoption</CardTitle></CardHeader><CardContent><ul className="prose-list"><li>Get started without heavy setup or custom engineering.</li></ul></CardContent></Card>
          <Card><CardHeader><CardTitle>Measurable outcomes</CardTitle></CardHeader><CardContent><ul className="prose-list"><li>Track progress with outcomes that matter to your team.</li></ul></CardContent></Card>
          <Card><CardHeader><CardTitle>Trusted operations</CardTitle></CardHeader><CardContent><ul className="prose-list"><li>Run with guardrails, audit trails, and reliable controls.</li></ul></CardContent></Card>
        </div>
      </section>
      <section className="section reveal">
        <h2 className="section-header">FAQ</h2>
        <Accordion>
        <AccordionItem key="What does Archetype Growth focus on?" value="What does Archetype Growth focus on?">
          <AccordionTrigger>What does Archetype Growth focus on?</AccordionTrigger>
          <AccordionContent>Growth equity investing in benefits and healthcare.</AccordionContent>
        </AccordionItem>
        <AccordionItem key="Who should contact the team?" value="Who should contact the team?">
          <AccordionTrigger>Who should contact the team?</AccordionTrigger>
          <AccordionContent>Founders, operators, and partners who want to learn more.</AccordionContent>
        </AccordionItem>
        </Accordion>
      </section>
    </>
  );
}
