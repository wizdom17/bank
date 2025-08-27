import {
    Body,
    Container,
    Head,
    Heading,
    Html,
    Img,
    Text,
  } from "@react-email/components";
  import * as React from "react";
  
  interface newUser {
    userEmail: any;
  }
  
  const baseUrl = 'https://www.coinvestfx.com'
  
  export const userRegistration = ({
    userEmail,
  }: newUser) => (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Img
            src={`${baseUrl}/_next/image?url=%2Fdark-app-logo.png&w=384&q=75`}
            width="212"
            height="88"
            alt="Coinvest"
            style={{
              margin: '0 auto',
              objectFit: 'contain' as const,
            }}
          />
          <Text style={tertiary}>New Registration</Text>
          <Heading style={secondary}>
            {userEmail} just registered an account.
          </Heading>
        </Container>
        <Text style={footer}>Securely powered by CoinVest.</Text>
      </Body>
    </Html>
  );  
  export default userRegistration;
  
  const main = {
    backgroundColor: "#ffffff",
    fontFamily: "HelveticaNeue,Helvetica,Arial,sans-serif",
  };
  
  const container = {
    backgroundColor: "#ffffff",
    border: "1px solid #eee",
    borderRadius: "5px",
    boxShadow: "0 5px 10px rgba(20,50,70,.2)",
    marginTop: "20px",
    maxWidth: "360px",
    margin: "0 auto",
    padding: "68px 0 130px",
  };
  const tertiary = {
    color: "#0a85ea",
    fontSize: "11px",
    fontWeight: 700,
    fontFamily: "HelveticaNeue,Helvetica,Arial,sans-serif",
    height: "16px",
    letterSpacing: "0",
    lineHeight: "16px",
    margin: "16px 8px 8px 8px",
    textTransform: "uppercase" as const,
    textAlign: "center" as const,
  };
  
  const secondary = {
    color: "#000",
    display: "block",
    fontFamily: "HelveticaNeue-Medium,Helvetica,Arial,sans-serif",
    fontSize: "20px",
    fontWeight: 500,
    lineHeight: "24px",
    marginBottom: "0",
    marginTop: "0",
    textAlign: "center" as const,
  };
  const footer = {
    color: "#000",
    fontSize: "12px",
    fontWeight: 800,
    letterSpacing: "0",
    lineHeight: "23px",
    margin: "0",
    marginTop: "20px",
    fontFamily: "HelveticaNeue,Helvetica,Arial,sans-serif",
    textAlign: "center" as const,
    textTransform: "uppercase" as const,
  };
  