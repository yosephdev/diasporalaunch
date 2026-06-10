import Link from "next/link";
import { Container } from "@/components/Container";
import { LinkButton } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="py-32">
      <Container className="max-w-xl text-center">
        <div className="display text-[6rem] text-diaspora-gold leading-none">404</div>
        <h1 className="display text-h1 mt-2">This page is off the map.</h1>
        <p className="mt-4 text-launch-black/75">
          The link is broken, the URL is wrong, or we&rsquo;ve moved things. Head home.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <LinkButton href="/" variant="primary">Back home</LinkButton>
          <LinkButton href="/services" variant="outline">See services</LinkButton>
        </div>
      </Container>
    </section>
  );
}
