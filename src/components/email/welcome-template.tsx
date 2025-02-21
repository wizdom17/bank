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
import React from "react";
interface BankWelcomeEmailProps {
  accountNumber: string;
  name: string;
  branchName?: string;
  routingNumber?: string;
  customerServicePhone?: string;
}

export default function BankWelcomeEmail({
  accountNumber = "****1234",
  name = "John Smith",
  branchName = "Main Street Branch",
  routingNumber = "021000021",
  customerServicePhone = "1-800-123-4567",
}: BankWelcomeEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Welcome to SecureBank - Your Account Information</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Welcome to SecureBank</Heading>

          <Text style={text}>Dear {name},</Text>

          <Text style={text}>
            Thank you for choosing SecureBank. Your account has been
            successfully opened and is now ready for use.
          </Text>

          <Section style={accountSection}>
            <Text style={accountLabel}>Your Secure Account Information:</Text>
            <Text style={accountNumberStyle}>
              Account Number: {accountNumber}
            </Text>
            <Text style={accountDetails}>Routing Number: {routingNumber}</Text>
            <Text style={accountDetails}>Home Branch: {branchName}</Text>
          </Section>

          <Section style={securitySection}>
            <Heading style={h2}>Important Security Information</Heading>
            <Text style={securityText}>
              • Never share your account details or online banking credentials
            </Text>
            <Text style={securityText}>
              • We will never ask for your password or full account number via
              email
            </Text>
            <Text style={securityText}>
              • Always access our website directly, not through email links
            </Text>
          </Section>

          <Text style={text}>
            For assistance, contact our 24/7 customer service:
            <br />
            Phone: {customerServicePhone}
            <br />
            Email:{" "}
            <Link style={link} href="mailto:support@securebank.com">
              support@securebank.com
            </Link>
          </Text>

          <Text style={disclaimer}>
            This email contains confidential information intended only for the
            named recipient. If you received this email in error, please delete
            it and notify our security team immediately.
          </Text>

          <Section>
            <Text style={footer}>
              SecureBank, Member FDIC
              <br />
              123 Financial Center, New York, NY 10001
              <br />© {new Date().getFullYear()} SecureBank. All rights
              reserved.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
};

const container = {
  padding: "40px 24px",
  margin: "0 auto",
  maxWidth: "600px",
};

const h1 = {
  color: "#002D72",
  fontSize: "24px",
  fontWeight: "bold",
  margin: "40px 0",
  padding: "0",
  lineHeight: "1.25",
};

const h2 = {
  color: "#002D72",
  fontSize: "18px",
  fontWeight: "bold",
  margin: "24px 0 16px",
  padding: "0",
};

const text = {
  color: "#1a1a1a",
  fontSize: "16px",
  lineHeight: "1.5",
  margin: "16px 0",
};

const accountSection = {
  backgroundColor: "#f8fafc",
  borderRadius: "8px",
  padding: "24px",
  margin: "32px 0",
  border: "1px solid #e2e8f0",
};

const accountLabel = {
  color: "#475569",
  fontSize: "14px",
  fontWeight: "500",
  margin: "0 0 16px",
};

const accountNumberStyle = {
  color: "#002D72",
  fontSize: "18px",
  fontWeight: "bold",
  margin: "8px 0",
  letterSpacing: "0.05em",
};

const accountDetails = {
  color: "#1a1a1a",
  fontSize: "16px",
  margin: "8px 0",
};

const securitySection = {
  backgroundColor: "#fff7ed",
  borderRadius: "8px",
  padding: "24px",
  margin: "32px 0",
  border: "1px solid #ffedd5",
};

const securityText = {
  color: "#9a3412",
  fontSize: "14px",
  lineHeight: "1.5",
  margin: "8px 0",
};

const nextSteps = {
  backgroundColor: "#f0f9ff",
  borderRadius: "8px",
  padding: "24px",
  margin: "32px 0",
  border: "1px solid #e0f2fe",
};

const link = {
  color: "#0051BB",
  textDecoration: "underline",
};

const disclaimer = {
  color: "#64748b",
  fontSize: "12px",
  lineHeight: "1.5",
  margin: "32px 0 16px",
  padding: "16px 0",
  borderTop: "1px solid #e2e8f0",
};

const footer = {
  color: "#64748b",
  fontSize: "12px",
  lineHeight: "1.5",
  margin: "16px 0",
};
