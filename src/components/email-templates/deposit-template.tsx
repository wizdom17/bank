import React from "react"
import {
  Body,
  Container,
  Column,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components"

interface DepositEmailProps {
  name: string
  amount: string
  date: string,
  balance: string
}

export const SuccessfulDepositEmail = ({ name, amount, date, balance }: DepositEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>Your deposit was successful</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={logoContainer}>
            <Img src={`https://coinvest-six.vercel.app/_next/image?url=%2Fapp-logo.png&w=384&q=75`} width="200" height="36" alt="Coinvest" />
          </Section>
          <Section style={content}>
            <Heading style={h1}>Deposit Confirmation</Heading>
            <Text style={text}>Hello {name},</Text>
            <Text style={text}>
              We're pleased to confirm that your deposit of ${amount} has been successfully processed and added to your account.
            </Text>
            <Section style={detailsContainer}>
              <Row>
                <Column>Balance: </Column>
                <Column style={detailValue}>${balance}</Column>
              </Row>
              <Row>
                <Column>Date: </Column>
                <Column style={detailValue}>{date}</Column>
              </Row>
            </Section>
            <Text style={text}>
              If you have any questions about this transaction, please don't hesitate to contact our customer support
              team.
            </Text>
            <Text style={text}>Thank you for choosing our services!</Text>
          </Section>
          <Hr style={hr} />
          <Section style={footer}>
            <Text style={footerText}>© 2025 CoinVest. All rights reserved.</Text>
            <Text style={footerText}>123 Riley Street, Chicago, FC 12345</Text>
            <Text style={footerText}>
              <Link href="https://coivest-six.vercel.app" style={link}>
                Website
              </Link>{" "}
              |
              <Link href="mailto:support@yourbank.com" style={link}>
                Support
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default SuccessfulDepositEmail

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
}

const container = {
  margin: "0 auto",
  padding: "20px 0 48px",
  width: "560px",
}

const logoContainer = {
  marginBottom: "24px",
}

const content = {
  backgroundColor: "#ffffff",
  border: "1px solid #e0e0e0",
  borderRadius: "5px",
  padding: "40px",
}

const h1 = {
  color: "#1a73e8",
  fontSize: "24px",
  fontWeight: "700",
  lineHeight: "30px",
  marginBottom: "24px",
}

const text = {
  color: "#444",
  fontSize: "16px",
  lineHeight: "24px",
  marginBottom: "16px",
}

const detailsContainer = {
  backgroundColor: "#f6f9fc",
  borderRadius: "4px",
  marginBottom: "24px",
  padding: "16px",
}

const detailValue = {
  fontWeight: "700",
  textAlign: "right" as const,
}

const hr = {
  borderColor: "#e0e0e0",
  margin: "20px 0",
}

const footer = {
  color: "#8898aa",
  fontSize: "12px",
  lineHeight: "16px",
}

const footerText = {
  marginBottom: "8px",
}

const link = {
  color: "#1a73e8",
  textDecoration: "underline",
}

