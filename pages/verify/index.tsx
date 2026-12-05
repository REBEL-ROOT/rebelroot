import React, { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import styled from 'styled-components';

export default function VerifyLookupPage() {
  const [certId, setCertId] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = certId.trim();
    if (!trimmed) return;
    router.push(`/verify/${encodeURIComponent(trimmed)}`);
  };

  return (
    <Wrapper>
      <Head>
        <title>Verify Credential | RebelRoot</title>
        <meta name="description" content="Verify RebelRoot internship certificates, offer letters, and official credentials." />
      </Head>

      <Card>
        <Badge>REBELROOT CREDENTIAL VERIFICATION</Badge>
        <Title>Verify a Certificate</Title>
        <Subtitle>
          Enter the Certificate ID printed on the document (e.g. <code>RR-INT-2026-A1B2C3</code>) or scan its QR code.
        </Subtitle>

        <Form onSubmit={handleSubmit}>
          <Input
            type="text"
            placeholder="Enter Certificate ID (e.g. RR-INT-2026-...)"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            required
          />
          <Button type="submit">Verify Credential</Button>
        </Form>
      </Card>
    </Wrapper>
  );
}

const Wrapper = styled.main`
  min-height: 75vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 1.5rem;
`;

const Card = styled.div`
  width: 100%;
  max-width: 56rem;
  background: rgb(var(--cardBackground, 255, 255, 255));
  border: 1px solid rgba(var(--text, 10, 18, 30), 0.12);
  border-radius: 1.6rem;
  padding: 4rem 3.2rem;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.08);
  text-align: center;
`;

const Badge = styled.span`
  display: inline-block;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 0.5rem 1.2rem;
  border-radius: 999px;
  background: rgba(var(--primary, 22, 115, 255), 0.12);
  color: rgb(var(--primary, 22, 115, 255));
  margin-bottom: 1.8rem;
`;

const Title = styled.h1`
  font-size: 3.2rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.6rem;
  opacity: 0.78;
  margin-bottom: 2.8rem;
  line-height: 1.6;
`;

const Form = styled.form`
  display: flex;
  gap: 1.2rem;
  flex-wrap: wrap;
`;

const Input = styled.input`
  flex: 1 1 26rem;
  padding: 1.4rem 1.6rem;
  font-size: 1.6rem;
  border-radius: 1rem;
  border: 1px solid rgba(var(--text, 10, 18, 30), 0.2);
  background: transparent;
  color: inherit;
`;

const Button = styled.button`
  padding: 1.4rem 2.4rem;
  font-size: 1.6rem;
  font-weight: 600;
  border: none;
  border-radius: 1rem;
  cursor: pointer;
  background: rgb(var(--primary, 22, 115, 255));
  color: #fff;
`;
