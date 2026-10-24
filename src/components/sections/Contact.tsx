import { profile } from "@/content/portfolio";
import { Section } from "@/components/ui/Section";
import { InlineLink } from "@/components/ui/InlineLink";

export function Contact() {
  return (
    <Section id="contact" index="04" label="Contact">
      <a
        href={`mailto:${profile.email}`}
        className="text-h2 break-all text-ink underline decoration-line underline-offset-8 transition-colors duration-200 ease-out hover:text-accent hover:decoration-accent"
      >
        {profile.email}
      </a>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
        {profile.links.map((link) => (
          <li key={link.href}>
            <InlineLink href={link.href}>{link.label}</InlineLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
