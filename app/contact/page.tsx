import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  return (
    <div className="landing-container">
      <section className="inner-page-hero">
        <Card className="reveal">
          <CardHeader>
            <Badge className="mb-3">Recreate</Badge>
            <CardTitle style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>Contact</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="lead">Tell us about your goals — the Recreate team will follow up shortly.</p>
            <div className="actions">
              <ButtonLink href="#" size="lg">Get started</ButtonLink>
            </div>
          </CardContent>
        </Card>
        <div className="inner-page-accent reveal reveal-delay-2" aria-hidden />
      </section>
      <section className="section reveal">
        <div className="content-two-column content-two-column-divider">
          <Card>
            <CardHeader>
              <CardTitle>Send a message</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="site-form" action="#" method="get">
                <div className="site-field">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input id="contact-name" name="name" placeholder="Your name" required />
                </div>
                <div className="site-field">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input id="contact-email" name="email" type="email" placeholder="you@company.com" required />
                </div>
                <div className="site-field">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea id="contact-message" name="message" placeholder="How can we help?" rows={4} required />
                </div>
                <Button type="submit" size="lg">Get started</Button>
              </form>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Why Recreate</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="prose-list">
                <li><strong>Core capability</strong> — Deliver value quickly with clear, focused workflows.</li>
                <li><strong>Easy adoption</strong> — Get started without heavy setup or custom engineering.</li>
                <li><strong>Measurable outcomes</strong> — Track progress with outcomes that matter to your team.</li>
                <li><strong>Trusted operations</strong> — Run with guardrails, audit trails, and reliable controls.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
