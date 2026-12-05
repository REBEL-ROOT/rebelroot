import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import type { GetServerSideProps } from 'next';
import styled from 'styled-components';
import { initTursoSchema, queryTurso } from 'utils/tursoClient';

interface CertificateData {
  id: string;
  certCode: string;
  recipientName: string;
  type: string;
  role: string;
  department: string | null;
  startDate: string | null;
  endDate: string | null;
  issuedAt: string;
  status: string;
  notes: string | null;
}

interface VerifyPageProps {
  found: boolean;
  verified: boolean;
  certificate: CertificateData | null;
  queriedId: string;
}

export const getServerSideProps: GetServerSideProps<VerifyPageProps> = async (context) => {
  const rawId = context.params?.id;
  const queriedId = (Array.isArray(rawId) ? rawId[0] : rawId || '').trim();

  if (!queriedId) {
    return { props: { found: false, verified: false, certificate: null, queriedId: '' } };
  }

  try {
    await initTursoSchema();
    const result = await queryTurso(
      `SELECT id, cert_code, recipient_name, type, role, department, start_date, end_date, issued_at, status, notes
       FROM certificates
       WHERE UPPER(cert_code) = UPPER(?) OR id = ?
       LIMIT 1`,
      [queriedId, queriedId],
    );

    if (!result.rows || result.rows.length === 0) {
      return { props: { found: false, verified: false, certificate: null, queriedId } };
    }

    const row = result.rows[0];
    const status = String(row.status || 'VALID').toUpperCase();

    return {
      props: {
        found: true,
        verified: status === 'VALID',
        queriedId,
        certificate: {
          id: String(row.id),
          certCode: String(row.cert_code),
          recipientName: String(row.recipient_name),
          type: String(row.type || 'INTERNSHIP'),
          role: String(row.role),
          department: row.department ? String(row.department) : null,
          startDate: row.start_date ? String(row.start_date) : null,
          endDate: row.end_date ? String(row.end_date) : null,
          issuedAt: String(row.issued_at),
          status,
          notes: row.notes ? String(row.notes) : null,
        },
      },
    };
  } catch (err) {
    console.error('SSR verify error:', err);
    return { props: { found: false, verified: false, certificate: null, queriedId } };
  }
};

export default function VerifyCertificatePage({ found, verified, certificate, queriedId }: VerifyPageProps) {
  return (
    <Wrapper>
      <Head>
        <title>
          {found && certificate ? `${certificate.recipientName} — Verified Credential | RebelRoot` : 'Credential Not Found | RebelRoot'}
        </title>
        <meta name="robots" content="noindex" />
      </Head>

      <Card>
        {!found || !certificate ? (
          <>
            <StatusPill $state="invalid">NOT FOUND</StatusPill>
            <Title>Credential Not Found</Title>
            <Subtitle>
              No record matched <code>{queriedId}</code>. Please double-check the Certificate ID or contact RebelRoot.
            </Subtitle>
            <Link href="/verify" passHref>
              <ActionLink>Try Another ID</ActionLink>
            </Link>
          </>
        ) : (
          <>
            <StatusPill $state={verified ? 'valid' : 'revoked'}>
              {verified ? 'VERIFIED & AUTHENTIC' : 'REVOKED'}
            </StatusPill>
            <Title>{certificate.recipientName}</Title>
            <Subtitle>
              {certificate.type.replace('_', ' ')} • <strong>{certificate.role}</strong>
            </Subtitle>

            <DetailsGrid>
              <DetailItem>
                <DetailLabel>Certificate ID</DetailLabel>
                <DetailValue>
                  <code>{certificate.certCode}</code>
                </DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Issued On</DetailLabel>
                <DetailValue>{certificate.issuedAt}</DetailValue>
              </DetailItem>
              {certificate.department && (
                <DetailItem>
                  <DetailLabel>Department</DetailLabel>
                  <DetailValue>{certificate.department}</DetailValue>
                </DetailItem>
              )}
              {(certificate.startDate || certificate.endDate) && (
                <DetailItem>
                  <DetailLabel>Duration</DetailLabel>
                  <DetailValue>
                    {certificate.startDate || '—'} to {certificate.endDate || 'Present'}
                  </DetailValue>
                </DetailItem>
              )}
            </DetailsGrid>

            {certificate.notes && <Notes>{certificate.notes}</Notes>}

            <Link href="/verify" passHref>
              <ActionLink>Verify Another Credential</ActionLink>
            </Link>
          </>
        )}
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
  max-width: 62rem;
  background: rgb(var(--cardBackground, 255, 255, 255));
  border: 1px solid rgba(var(--text, 10, 18, 30), 0.12);
  border-radius: 1.6rem;
  padding: 4rem 3.2rem;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.08);
  text-align: center;
`;

const StatusPill = styled.span<{ $state: 'valid' | 'revoked' | 'invalid' }>`
  display: inline-block;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 0.6rem 1.4rem;
  border-radius: 999px;
  margin-bottom: 1.8rem;
  background: ${(p) =>
    p.$state === 'valid'
      ? 'rgba(16, 185, 129, 0.14)'
      : p.$state === 'revoked'
      ? 'rgba(245, 158, 11, 0.16)'
      : 'rgba(239, 68, 68, 0.14)'};
  color: ${(p) => (p.$state === 'valid' ? '#059669' : p.$state === 'revoked' ? '#d97706' : '#dc2626')};
`;

const Title = styled.h1`
  font-size: 3.2rem;
  font-weight: 700;
  margin-bottom: 0.8rem;
`;

const Subtitle = styled.p`
  font-size: 1.7rem;
  opacity: 0.82;
  margin-bottom: 2.8rem;
`;

const DetailsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(22rem, 1fr));
  gap: 1.6rem;
  text-align: left;
  margin-bottom: 2.4rem;
`;

const DetailItem = styled.div`
  padding: 1.4rem 1.6rem;
  border-radius: 1rem;
  border: 1px solid rgba(var(--text, 10, 18, 30), 0.1);
`;

const DetailLabel = styled.div`
  font-size: 1.2rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  opacity: 0.6;
  margin-bottom: 0.4rem;
`;

const DetailValue = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
`;

const Notes = styled.p`
  font-size: 1.4rem;
  opacity: 0.78;
  margin-bottom: 2.4rem;
  line-height: 1.6;
`;

const ActionLink = styled.a`
  display: inline-block;
  margin-top: 0.8rem;
  font-size: 1.5rem;
  font-weight: 600;
  color: rgb(var(--primary, 22, 115, 255));
  text-decoration: underline;
`;
