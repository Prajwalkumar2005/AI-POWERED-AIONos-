import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";

/** Sent to the person who joined the waitlist. Brand: black, white, one lime accent. */
export default function WaitlistConfirmation({ githubUrl = "https://github.com" }: { githubUrl?: string }) {
  return (
    <Html lang="en">
      <Head />
      <Preview>You&apos;re on the AionOS waitlist. One email when the first build is ready.</Preview>
      <Body style={{ backgroundColor: "#0A0A0A", fontFamily: "Manrope, Segoe UI, Arial, sans-serif", margin: 0, padding: "32px 0" }}>
        <Container style={{ maxWidth: 520, margin: "0 auto", padding: "0 24px" }}>
          <Text style={{ fontFamily: "monospace", fontSize: 12, letterSpacing: "0.1em", color: "#A1A1AA", textTransform: "uppercase", margin: 0 }}>
            AionOS · Early development
          </Text>
          <Heading style={{ color: "#FAFAFA", fontSize: 28, lineHeight: "1.15", margin: "16px 0 0" }}>
            You&apos;re on the list. <span style={{ color: "#C6F432" }}>Switched on.</span>
          </Heading>
          <Text style={{ color: "#D4D4D8", fontSize: 16, lineHeight: "1.6" }}>
            Thanks for joining the AionOS waitlist. You&apos;ll get one email when the first build is ready to try. That will
            be archive and restore: free space safely, and bring any file back by asking in plain words.
          </Text>
          <Text style={{ color: "#D4D4D8", fontSize: 16, lineHeight: "1.6" }}>
            No newsletter and no spam. Until then, you can follow the build day by day:
          </Text>
          <Section style={{ margin: "24px 0" }}>
            <Link
              href={githubUrl}
              style={{ backgroundColor: "#C6F432", color: "#0A0A0A", borderRadius: 999, padding: "12px 20px", fontWeight: 700, fontSize: 15, textDecoration: "none" }}
            >
              Follow the build on GitHub
            </Link>
          </Section>
          <Text style={{ color: "#71717A", fontSize: 13, lineHeight: "1.6" }}>
            Always on. Never sharing. If you didn&apos;t sign up, ignore this email and you won&apos;t hear from us again.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
