import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import styled from 'styled-components';

interface CertificateRow {
  id: string;
  cert_code: string;
  recipient_name: string;
  recipient_email: string | null;
  type: string;
  role: string;
  department: string | null;
  start_date: string | null;
  end_date: string | null;
  issued_at: string;
  status: string;
  notes: string | null;
}

export default function AdminCertificatesPage() {
  const [token, setToken] = useState<string>('');
  const [certificates, setCertificates] = useState<CertificateRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form state
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [type, setType] = useState('INTERNSHIP');
  const [role, setRole] = useState('');
  const [department, setDepartment] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [origin, setOrigin] = useState('https://www.rebelroot.xyz');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
      const stored = localStorage.getItem('rr_admin_token') || '';
      setToken(stored);
      if (stored) {
        fetchCertificates(stored);
      } else {
        setLoading(false);
      }
    }
  }, []);

  async function fetchCertificates(authToken: string) {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/certificates', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load certificates');
      setCertificates(data.certificates || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/admin/certificates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          recipientName,
          recipientEmail,
          type,
          role,
          department,
          startDate,
          endDate,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to issue certificate');
      setRecipientName('');
      setRecipientEmail('');
      setRole('');
      setDepartment('');
      setStartDate('');
      setEndDate('');
      setNotes('');
      await fetchCertificates(token);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleStatus(cert: CertificateRow) {
    const nextStatus = cert.status === 'VALID' ? 'REVOKED' : 'VALID';
    try {
      const res = await fetch('/api/admin/certificates', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: cert.id, status: nextStatus }),
      });
      if (!res.ok) throw new Error('Failed to update status');
      await fetchCertificates(token);
    } catch (err: any) {
      setError(err.message);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this certificate permanently?')) return;
    try {
      const res = await fetch('/api/admin/certificates', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error('Failed to delete certificate');
      await fetchCertificates(token);
    } catch (err: any) {
      setError(err.message);
    }
  }

  if (!token) {
    return (
      <Wrapper>
        <Card>
          <Title>Admin Authentication Required</Title>
          <p style={{ fontSize: '1.6rem', marginBottom: '2rem' }}>
            Please sign in at the main Admin panel first.
          </p>
          <Link href="/admin" passHref>
            <PrimaryButton as="a">Go to Admin Login</PrimaryButton>
          </Link>
        </Card>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <Head>
        <title>Certificates & QR Manager | RebelRoot Admin</title>
      </Head>

      <HeaderRow>
        <div>
          <Title>Certificates & QR Manager</Title>
          <Subtitle>Issue internship certificates, offer letters, badges, and download QR codes.</Subtitle>
        </div>
        <Link href="/admin" passHref>
          <SecondaryLink>← Back to Admin</SecondaryLink>
        </Link>
      </HeaderRow>

      {error && <ErrorBanner>{error}</ErrorBanner>}

      <Card>
        <SectionTitle>Issue New Credential</SectionTitle>
        <FormGrid onSubmit={handleCreate}>
          <Input placeholder="Recipient Full Name *" value={recipientName} onChange={(e) => setRecipientName(e.target.value)} required />
          <Input placeholder="Recipient Email (optional)" type="email" value={recipientEmail} onChange={(e) => setRecipientEmail(e.target.value)} />
          <Select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="INTERNSHIP">Internship Certificate</option>
            <option value="OFFER_LETTER">Offer Letter</option>
            <option value="LOR">Letter of Recommendation</option>
            <option value="BADGE">Digital ID Badge</option>
            <option value="EVENT">Event / Workshop Pass</option>
          </Select>
          <Input placeholder="Role / Title * (e.g. Frontend Intern)" value={role} onChange={(e) => setRole(e.target.value)} required />
          <Input placeholder="Department (e.g. Engineering)" value={department} onChange={(e) => setDepartment(e.target.value)} />
          <Input placeholder="Start Date (YYYY-MM-DD)" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          <Input placeholder="End Date (YYYY-MM-DD)" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          <Input placeholder="Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <PrimaryButton type="submit" disabled={submitting}>
            {submitting ? 'Issuing...' : 'Issue & Generate QR'}
          </PrimaryButton>
        </FormGrid>
      </Card>

      <Card>
        <SectionTitle>Issued Credentials ({certificates.length})</SectionTitle>
        {loading ? (
          <p style={{ fontSize: '1.5rem' }}>Loading...</p>
        ) : certificates.length === 0 ? (
          <p style={{ fontSize: '1.5rem', opacity: 0.7 }}>No certificates issued yet.</p>
        ) : (
          <List>
            {certificates.map((cert) => {
              const verifyUrl = `${origin}/verify/${cert.cert_code}`;
              const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(verifyUrl)}`;
              return (
                <CertRow key={cert.id}>
                  <QrBox>
                    <img src={qrUrl} alt={`QR for ${cert.cert_code}`} width={96} height={96} />
                  </QrBox>
                  <CertInfo>
                    <div style={{ fontWeight: 700, fontSize: '1.7rem' }}>
                      {cert.recipient_name}{' '}
                      <StatusTag $valid={cert.status === 'VALID'}>{cert.status}</StatusTag>
                    </div>
                    <div style={{ fontSize: '1.4rem', opacity: 0.8, margin: '0.4rem 0' }}>
                      {cert.type} • {cert.role} {cert.department ? `(${cert.department})` : ''}
                    </div>
                    <div style={{ fontSize: '1.3rem', opacity: 0.7 }}>
                      Code: <code>{cert.cert_code}</code> • Issued: {cert.issued_at}
                    </div>
                    <div style={{ marginTop: '0.8rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      <a href={verifyUrl} target="_blank" rel="noreferrer">Open Verify Page</a>
                      <a href={qrUrl} download={`${cert.cert_code}.png`} target="_blank" rel="noreferrer">Download QR</a>
                      <SmallBtn onClick={() => toggleStatus(cert)}>
                        {cert.status === 'VALID' ? 'Revoke' : 'Restore'}
                      </SmallBtn>
                      <SmallBtn $danger onClick={() => handleDelete(cert.id)}>Delete</SmallBtn>
                    </div>
                  </CertInfo>
                </CertRow>
              );
            })}
          </List>
        )}
      </Card>
    </Wrapper>
  );
}

const Wrapper = styled.main`
  max-width: 100rem;
  margin: 0 auto;
  padding: 4rem 2rem;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.6rem;
  margin-bottom: 2.8rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 700;
`;

const Subtitle = styled.p`
  font-size: 1.5rem;
  opacity: 0.75;
`;

const SecondaryLink = styled.a`
  font-size: 1.5rem;
  font-weight: 600;
  text-decoration: underline;
`;

const ErrorBanner = styled.div`
  padding: 1.2rem 1.6rem;
  border-radius: 0.8rem;
  background: rgba(239, 68, 68, 0.14);
  color: #dc2626;
  font-size: 1.4rem;
  margin-bottom: 2rem;
`;

const Card = styled.section`
  background: rgb(var(--cardBackground, 255, 255, 255));
  border: 1px solid rgba(var(--text, 10, 18, 30), 0.12);
  border-radius: 1.4rem;
  padding: 2.4rem;
  margin-bottom: 2.8rem;
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1.8rem;
`;

const FormGrid = styled.form`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(22rem, 1fr));
  gap: 1.2rem;
`;

const Input = styled.input`
  padding: 1.1rem 1.4rem;
  font-size: 1.4rem;
  border-radius: 0.8rem;
  border: 1px solid rgba(var(--text, 10, 18, 30), 0.2);
  background: transparent;
  color: inherit;
`;

const Select = styled.select`
  padding: 1.1rem 1.4rem;
  font-size: 1.4rem;
  border-radius: 0.8rem;
  border: 1px solid rgba(var(--text, 10, 18, 30), 0.2);
  background: transparent;
  color: inherit;
`;

const PrimaryButton = styled.button`
  padding: 1.1rem 2rem;
  font-size: 1.5rem;
  font-weight: 600;
  border: none;
  border-radius: 0.8rem;
  cursor: pointer;
  background: rgb(var(--primary, 22, 115, 255));
  color: #fff;
  text-decoration: none;
  display: inline-block;
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
`;

const CertRow = styled.div`
  display: flex;
  gap: 1.8rem;
  align-items: center;
  padding: 1.4rem;
  border-radius: 1rem;
  border: 1px solid rgba(var(--text, 10, 18, 30), 0.1);
  flex-wrap: wrap;
`;

const QrBox = styled.div`
  background: #fff;
  padding: 0.6rem;
  border-radius: 0.8rem;
  line-height: 0;
`;

const CertInfo = styled.div`
  flex: 1;
  min-width: 24rem;
`;

const StatusTag = styled.span<{ $valid: boolean }>`
  font-size: 1.1rem;
  padding: 0.25rem 0.8rem;
  border-radius: 999px;
  margin-left: 0.8rem;
  background: ${(p) => (p.$valid ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.18)')};
  color: ${(p) => (p.$valid ? '#059669' : '#d97706')};
`;

const SmallBtn = styled.button<{ $danger?: boolean }>`
  font-size: 1.3rem;
  padding: 0.3rem 0.9rem;
  border-radius: 0.6rem;
  border: 1px solid rgba(var(--text, 10, 18, 30), 0.2);
  background: transparent;
  color: ${(p) => (p.$danger ? '#dc2626' : 'inherit')};
  cursor: pointer;
`;
