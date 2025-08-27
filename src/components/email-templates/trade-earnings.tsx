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

interface DailyTradeEarningsProps {
  customerName: string;
  date: string;
  totalEarnings: number;
  percentageChange: number;
  isPositive: boolean;
  portfolioValue: number;
  trades: {
    assetName: string;
    assetSymbol: string;
    quantity: number;
    priceChange: number;
    earnings: number;
    isPositive: boolean;
  }[];
}

export const DailyTradeEarningsEmail: React.FC<DailyTradeEarningsProps> = ({
  customerName,
  date,
  totalEarnings,
  percentageChange,
  isPositive,
  portfolioValue,
  trades,
}) => {
  const baseUrl = "https://coinvest-six.vercel.app";

  return (
    <Html>
      <Head />
      <Preview>Your Daily Trading Summary - {date}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={logoContainer}>
            <Img
              src={`https://coinvest-six.vercel.app/_next/image?url=%2Fapp-logo.png&w=384&q=75`}
              width="180"
              height="40"
              alt="Coinvest fx"
              style={logo}
            />
          </Section>

          <Section style={content}>
            <Heading style={heading}>Daily Trading Summary</Heading>

            <Text style={paragraph}>Dear {customerName},</Text>

            <Text style={paragraph}>
              Here's a summary of your trading activity and earnings for {date}.
            </Text>

            {/* Summary Card */}
            <div style={summaryContainer}>
              <div style={summaryRow}>
                <div style={summaryCol}>
                  <Text style={summaryLabel}>Total Earnings</Text>
                  <Text
                    style={{
                      ...summaryValue,
                      color: isPositive ? "#10b981" : "#ef4444",
                    }}
                  >
                    {isPositive ? "+" : ""}
                    {totalEarnings.toFixed(2)} USD
                  </Text>
                </div>
                <div style={summaryCol}>
                  <Text style={summaryLabel}>Daily Change</Text>
                  <Text
                    style={{
                      ...summaryValue,
                      color: isPositive ? "#10b981" : "#ef4444",
                    }}
                  >
                    {isPositive ? "+" : ""}
                    {percentageChange}%
                  </Text>
                </div>
                <div style={summaryCol}>
                  <Text style={summaryLabel}>Portfolio Value</Text>
                  <Text style={summaryValue}>${portfolioValue.toFixed(2)}</Text>
                </div>
              </div>
            </div>

            {/* Performance Visualization */}
            <div style={performanceContainer}>
              <Heading as="h3" style={sectionHeading}>
                Performance
              </Heading>
              <div style={performanceBar}>
                <div
                  style={{
                    ...performanceIndicator,
                    width: `${Math.min(Math.abs(percentageChange) * 10, 100)}%`,
                    backgroundColor: isPositive ? "#10b981" : "#ef4444",
                  }}
                ></div>
              </div>
            </div>

            {/* Trades Table */}
            <div style={tableContainer}>
              <Heading as="h3" style={sectionHeading}>
                Today's Trades
              </Heading>
              <table style={table}>
                <thead>
                  <tr>
                    <th style={tableHeaderCell}>Asset</th>
                    <th style={tableHeaderCell}>Symbol</th>
                    <th style={tableHeaderCell}>Quantity</th>
                    <th style={tableHeaderCell}>Price Change</th>
                    <th style={tableHeaderCell}>Earnings</th>
                  </tr>
                </thead>
                <tbody>
                  {trades.map((trade, index) => (
                    <tr key={index}>
                      <td style={tableCell}>{trade.assetName}</td>
                      <td style={tableCell}>{trade.assetSymbol}</td>
                      <td style={tableCell}>{trade.quantity}</td>
                      <td
                        style={{
                          ...tableCell,
                          color: trade.isPositive ? "#10b981" : "#ef4444",
                        }}
                      >
                        {trade.isPositive ? "+" : ""}
                        {trade.priceChange}%
                      </td>
                      <td
                        style={{
                          ...tableCell,
                          color: trade.isPositive ? "#10b981" : "#ef4444",
                        }}
                      >
                        {trade.isPositive ? "+" : ""}$
                        {Math.abs(trade.earnings).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={ctaContainer}>
              <Button style={button} href={`${baseUrl}/dashboard/portfolio`}>
                View Full Portfolio
              </Button>
            </div>

            <Text style={paragraph}>
              For a detailed breakdown of your trades and portfolio performance,
              please visit your dashboard.
            </Text>

            <Text style={paragraph}>
              Thank you for choosing Coinvest FX for your investment needs.
            </Text>

            <Text style={paragraph}>
              Best regards,
              <br />
              The Coinvest FX Team
            </Text>

            <Hr style={hr} />

            <Text style={footer}>
              This is an automated message. Please do not reply directly to this
              email. The information contained in this email is for
              informational purposes only and does not constitute financial
              advice.
            </Text>

            <Text style={footer}>
              © 2025 Coinvest FX Inc. All rights reserved.
              <br />
              123 Wall Street, New York, NY 10005
            </Text>

            <div style={footerLinks}>
              <Link href={`${baseUrl}/privacy`} style={link}>
                Privacy Policy
              </Link>{" "}
              •{" "}
              <Link href={`${baseUrl}/terms`} style={link}>
                Terms of Service
              </Link>{" "}
              •{" "}
              <Link href={`${baseUrl}/unsubscribe`} style={link}>
                Unsubscribe
              </Link>
            </div>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default DailyTradeEarningsEmail;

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
  padding: "0 30px",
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

const summaryContainer = {
  padding: "20px",
  backgroundColor: "#f8fafc",
  borderRadius: "5px",
  margin: "20px 0",
  border: "1px solid #e6ebf1",
};

import { CSSProperties } from "react";

const summaryRow: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
};

const summaryCol = {
  flex: "1 1 30%",
  minWidth: "120px",
  padding: "10px",
  textAlign: "center" as const,
};

const summaryLabel: CSSProperties = {
  fontSize: "13px",
  color: "#8898aa",
  textTransform: "uppercase" as const,
  margin: "0 0 5px",
};

const summaryValue = {
  fontSize: "22px",
  color: "#3c4149",
  margin: "0",
  fontWeight: "600",
};

const performanceContainer = {
  margin: "24px 0",
};

const performanceBar = {
  height: "12px",
  backgroundColor: "#e6ebf1",
  borderRadius: "6px",
  overflow: "hidden",
};

const performanceIndicator = {
  height: "100%",
  borderRadius: "6px",
};

const sectionHeading = {
  fontSize: "18px",
  fontWeight: "600",
  color: "#484848",
  margin: "0 0 10px",
};

const tableContainer = {
  margin: "24px 0",
};

const table = {
  width: "100%",
  borderCollapse: "collapse" as const,
};

const tableHeaderCell = {
  padding: "10px",
  fontSize: "13px",
  color: "#8898aa",
  textTransform: "uppercase" as const,
  borderBottom: "1px solid #e6ebf1",
  textAlign: "left" as const,
};

const tableCell = {
  padding: "10px",
  fontSize: "14px",
  color: "#3c4149",
  borderBottom: "1px solid #e6ebf1",
};

const ctaContainer = {
  padding: "24px 0",
  textAlign: "center" as const,
};

const button = {
  backgroundColor: "#0070f3",
  borderRadius: "5px",
  color: "#fff",
  fontSize: "14px",
  fontWeight: "500",
  textDecoration: "none",
  textAlign: "center" as const,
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
  textAlign: "center" as const,
  margin: "24px 0",
};

const link = {
  color: "#0070f3",
  textDecoration: "underline",
};
