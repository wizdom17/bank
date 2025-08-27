import React from "react";
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Button,
  Heading,
  Hr,
  Img,
  Link,
  Preview,
} from "@react-email/components";

interface TradeConfirmationEmailProps {
  tradeId: string;
  customerName: string;
  tradeDate: string;
  tradeTime: string;
}

const TradeConfirmationEmail: React.FC<TradeConfirmationEmailProps> = ({
  tradeId,
  customerName,
  tradeDate,
  tradeTime,
}) => {
  const baseUrl = "https://coinvest-six.vercel.app";

  return (
    <Html>
      <Head />
      <Preview>Your trade has been successfully initiated - {tradeId}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={logoContainer}>
            <Img
              src={`https://coinvest-six.vercel.app/_next/image?url=%2Fapp-logo.png&w=384&q=75`}
              width="180"
              height="40"
              alt="Coinvest Trading"
              style={logo}
            />
          </Section>

          <Section style={content}>
            <Heading style={heading}>Trade Successfully Initiated</Heading>

            <Text style={paragraph}>Dear {customerName},</Text>

            <Text style={paragraph}>
              We're pleased to confirm that your 21 day trade for three sessions has been successfully
              initiated. Your order is now being processed and will be executed
              according to market conditions.
            </Text>

            <div style={boxInfoContainer}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <Text style={boxInfoTitle}>Trade ID</Text>
                  <Text style={boxInfoValue}>{tradeId}</Text>
                </div>
                <div>
                  <Text style={boxInfoTitle}>Date & Time</Text>
                  <Text style={boxInfoValue}>
                    {tradeDate} at {tradeTime}
                  </Text>
                </div>
              </div>
            </div>
            <Text style={paragraph}>
              You can track the status of your trade in real-time through your
              account dashboard.
            </Text>

            <div style={ctaContainer}>
              <Button style={button} href={`${baseUrl}/trades/${tradeId}`}>
                View Trade Details
              </Button>
            </div>

            <Text style={paragraph}>
              If you have any questions or need assistance, please don't
              hesitate to contact our customer support team at
              support@coivestfx.com
            </Text>

            <Text style={paragraph}>
              Thank you for choosing Coinvest Trading for your investment needs.
            </Text>

            <Text style={paragraph}>
              Best regards,
              <br />
              The Coinvest Trading Team
            </Text>

            <Hr style={hr} />

            <Text style={footer}>
              This is an automated message. Please do not reply directly to this
              email. For security purposes, please verify all trade
              confirmations against your account dashboard.
            </Text>

            <Text style={footer}>
              © 2025 Coinvest Trading Inc. All rights reserved.
              <br />
              123 Wall Street, New York, NY 10005
            </Text>

            <div style={footerLinks}>
              <Link href={`${baseUrl}#`} style={link}>
                Privacy Policy
              </Link>{" "}
              •{" "}
              <Link href={`${baseUrl}#`} style={link}>
                Terms of Service
              </Link>{" "}
              •{" "}
              <Link href={`${baseUrl}#`} style={link}>
                Unsubscribe
              </Link>
            </div>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default TradeConfirmationEmail;

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
  maxWidth: "600px",
  borderRadius: "5px",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
};

const logoContainer = {
  padding: "20px 30px",
  borderBottom: "1px solid #e6ebf1",
};

const logo = {
  margin: "0 auto",
};

const content = {
  padding: "0 10px",
};

const heading = {
  fontSize: "24px",
  letterSpacing: "-0.5px",
  lineHeight: "1.3",
  fontWeight: "700",
  color: "#484848",
  padding: "17px 0 0",
};

const paragraph = {
  margin: "0 0 15px",
  fontSize: "15px",
  lineHeight: "1.4",
  color: "#3c4149",
};

const boxInfoContainer = {
  padding: "20px",
  backgroundColor: "#f8fafc",
  borderRadius: "5px",
  margin: "20px 0",
  border: "1px solid #e6ebf1",
};

const boxInfoTitle = {
  fontSize: "13px",
  color: "#8898aa",
  margin: "0 0 5px",
};

const boxInfoValue = {
  fontSize: "15px",
  color: "#3c4149",
  margin: "0",
  fontWeight: "500",
};

const tableContainer = {
  margin: "24px 0",
};

const tableHeading = {
  fontSize: "18px",
  fontWeight: "600",
  color: "#484848",
  margin: "0 0 10px",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const tableHeaderCell = {
  padding: "10px",
  fontSize: "13px",
  color: "#8898aa",
  borderBottom: "1px solid #e6ebf1",
};

const tableCell = {
  padding: "10px",
  fontSize: "14px",
  color: "#3c4149",
  borderBottom: "1px solid #e6ebf1",
};

const ctaContainer = {
  padding: "24px 0",
};

const button = {
  backgroundColor: "#0070f3",
  borderRadius: "5px",
  color: "#fff",
  fontSize: "14px",
  fontWeight: "500",
  textDecoration: "none",
  padding: "12px 20px",
  display: "inline-block",
};

const hr = {
  borderColor: "#e6ebf1",
  margin: "20px 0",
};

const footer = {
  color: "#8898aa",
  fontSize: "12px",
  lineHeight: "16px",
  margin: "12px 0",
};

const footerLinks = {
  color: "#8898aa",
  fontSize: "12px",
  lineHeight: "16px",
  margin: "24px 0",
};

const link = {
  color: "#0070f3",
  textDecoration: "underline",
};

