import { Body, Container, Head, Html, Preview, Text } from "@react-email/components";

/** Internal notification to the team for each new lead. */
export default function NewLead({ email, type, source }: { email: string; type: string; source: string }) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{`New ${type} signup: ${email}`}</Preview>
      <Body style={{ fontFamily: "Segoe UI, Arial, sans-serif", backgroundColor: "#FAFAFA", padding: "24px 0" }}>
        <Container style={{ maxWidth: 480, margin: "0 auto", padding: "0 24px" }}>
          <Text style={{ fontSize: 18, fontWeight: 700, color: "#0A0A0A" }}>New {type} signup</Text>
          <Text style={{ fontSize: 15, color: "#0A0A0A" }}>Email: {email}</Text>
          <Text style={{ fontSize: 13, color: "#52525B" }}>Source: {source}</Text>
        </Container>
      </Body>
    </Html>
  );
}
