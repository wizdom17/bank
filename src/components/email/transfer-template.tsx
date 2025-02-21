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

interface TransferEmailProps {
  recipientName: string;
  senderName: string;
  amount: string;
  transferDate: string;
  transferId: string;
  currentBalance?: string;
  accountLastFour?: string;
  bankName?: string;
}

export default function TransferNotificationEmail({
  recipientName = "John Smith",
  senderName = "Jane Doe",
  amount = "$1,000.00",
  transferDate = "February 21, 2024",
  transferId = "TRF-123456789",
  currentBalance = "$5,250.00",
  accountLastFour = "1234",
  bankName = "SecureBank",
}: TransferEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>
        New incoming transfer of {amount} from {senderName}
      </Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Incoming Transfer Alert</Heading>

          <Section style={amountSection}>
            <Text style={amountText}>{amount}</Text>
            <Text style={transferStatus}>Transfer Received</Text>
          </Section>

          <Section style={detailsSection}>
            <table style={tableStyles}>
              <tbody>
                <tr>
                  <td style={tableLabelCell}>From:</td>
                  <td style={tableValueCell}>{senderName}</td>
                </tr>
                <tr>
                  <td style={tableLabelCell}>Date:</td>
                  <td style={tableValueCell}>{transferDate}</td>
                </tr>
                <tr>
                  <td style={tableLabelCell}>Transfer ID:</td>
                  <td style={tableValueCell}>{transferId}</td>
                </tr>
                <tr>
                  <td style={tableLabelCell}>Account:</td>
                  <td style={tableValueCell}>****{accountLastFour}</td>
                </tr>
                <tr>
                  <td style={tableLabelCell}>Available Balance:</td>
                  <td style={tableValueCell}>{currentBalance}</td>
                </tr>
              </tbody>
            </table>
          </Section>

          <Section style={actionSection}>
            <Link
              href="https://secure.example-bank.com/transfer-details"
              style={viewDetailsButton}
            >
              View Transfer Details
            </Link>
          </Section>

          <Section style={securitySection}>
            <Heading style={h2}>Security Notice</Heading>
            <Text style={securityText}>
              • If you don't recognize this transfer, please contact us
              immediately
            </Text>
            <Text style={securityText}>
              • Never share your transfer details or banking credentials with
              anyone
            </Text>
            <Text style={securityText}>
              • Our bank will never ask you to verify transfers via email
            </Text>
          </Section>

          <Text style={helpText}>
            Need assistance? Contact our 24/7 support:
            <br />
            Phone: 1-800-123-4567
            <br />
            Email:{" "}
            <Link href="mailto:support@securebank.com" style={link}>
              support@securebank.com
            </Link>
          </Text>

          <Text style={disclaimer}>
            This is an automated message. Please do not reply to this email. For
            your security, always log in to your account directly through our
            website or mobile app to verify transactions.
          </Text>

          <Section>
            <Text style={footer}>
              {bankName}, Member FDIC
              <br />
              123 Financial Center, New York, NY 10001
              <br />© {new Date().getFullYear()} {bankName}. All rights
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
};

const h2 = {
  color: "#002D72",
  fontSize: "18px",
  fontWeight: "bold",
  margin: "24px 0 16px",
  padding: "0",
};

const amountSection = {
  backgroundColor: "#f0f9ff",
  borderRadius: "8px",
  padding: "32px 24px",
  margin: "32px 0",
};

const amountText = {
  color: "#002D72",
  fontSize: "36px",
  fontWeight: "bold",
  margin: "0 0 8px",
};

const transferStatus = {
  color: "#059669",
  fontSize: "16px",
  fontWeight: "500",
  margin: "0",
};

const detailsSection = {
  backgroundColor: "#ffffff",
  borderRadius: "8px",
  padding: "24px",
  margin: "32px 0",
  border: "1px solid #e2e8f0",
};

const tableStyles = {
  width: "100%",
  borderCollapse: "collapse" as const,
};

const tableLabelCell = {
  color: "#64748b",
  fontSize: "14px",
  padding: "8px 0",
  width: "40%",
};

const tableValueCell = {
  color: "#1a1a1a",
  fontSize: "14px",
  padding: "8px 0",
  fontWeight: "500",
};

const actionSection = {
  margin: "32px 0",
};

const viewDetailsButton = {
  backgroundColor: "#002D72",
  borderRadius: "6px",
  color: "#ffffff",
  display: "inline-block",
  fontSize: "16px",
  fontWeight: "bold",
  padding: "12px 24px",
  textDecoration: "none",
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

const helpText = {
  color: "#1a1a1a",
  fontSize: "14px",
  lineHeight: "1.5",
  margin: "24px 0",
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

// const footerContainer = {
//   textAlign: "center",
// }

const footer = {
  color: "#64748b",
  fontSize: "12px",
  lineHeight: "1.5",
  margin: "16px 0",
};
