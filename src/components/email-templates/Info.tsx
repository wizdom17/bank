import React from "react";
import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface InfoEmailProps {
  name: string;
  message: string;
}

export const Info = ({ name, message }: InfoEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>Info from SericaCapital</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={logoContainer}>
            <Img
              src="https://sericacapitalfunds.vercel.app/_next/image?url=%2Fapp-logo.png&w=384&q=75"
              width="200"
              height="36"
              alt="SericaCapital"
            />
          </Section>
          <Section style={content}>
            <Text style={text}>
              Dear {name},
              <br />
              <br />
              {message
                ?.split(".")
                .filter((line) => line.trim() !== "")
                .map((line, index) => (
                  <span key={index}>
                    {line.trim()}.<br />
                    <br />
                  </span>
                ))}
              Please don’t hesitate to reach out with any questions — we’re here
              to help.
              <br />
              Warm regards,
              <br />
              <strong>SericaCapital Customer Support</strong>
            </Text>
          </Section>
          <Hr style={hr} />
          <Section style={footer}>
            <Text style={footerText}>
              © 2025 SericaCapital. All rights reserved.
            </Text>
            <Text style={footerText}>123 Riley Street, Chicago, FC 12345</Text>
            {/* <Text style={footerText}>
              <Link href="https://coivest-six.vercel.app" style={link}>
                Website
              </Link>{" "}
              |{" "}
              <Link href="mailto:support@yourbank.com" style={link}>
                Support
              </Link>
            </Text> */}
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default Info;

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
  margin: "0 auto",
  padding: "20px 0 48px",
  width: "560px",
};

const logoContainer = {
  marginBottom: "24px",
};

const content = {
  backgroundColor: "#ffffff",
  border: "1px solid #e0e0e0",
  borderRadius: "5px",
  padding: "40px",
};

const text = {
  color: "#444",
  fontSize: "16px",
  lineHeight: "24px",
  marginBottom: "16px",
};

const hr = {
  borderColor: "#e0e0e0",
  margin: "20px 0",
};

const footer = {
  color: "#8898aa",
  fontSize: "12px",
  lineHeight: "16px",
};

const footerText = {
  marginBottom: "8px",
};

const link = {
  color: "#1a73e8",
  textDecoration: "underline",
};
