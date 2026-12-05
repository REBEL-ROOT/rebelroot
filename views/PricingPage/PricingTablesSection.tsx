import NextLink from 'next/link';
import React from 'react';
import styled from 'styled-components';
import Button from 'components/Button';
import OverTitle from 'components/OverTitle';
import SectionTitle from 'components/SectionTitle';
import { media } from 'utils/media';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.rebelroot.mocoffice&hl=en&pli=1';

const PRO_FEATURES = [
  {
    title: '100% Ad-Free Experience',
    desc: 'Permanently removes all banner, interstitial, and rewarded ad prompts across the app.',
  },
  {
    title: 'Multiple Chat Switch',
    desc: 'Process and switch between multiple AI document chats simultaneously without losing progress.',
  },
  {
    title: 'Remove Watermarks & Clean Export',
    desc: 'Export clean PDFs and remove existing document watermarks.',
  },
  {
    title: 'Unlimited Live Web & AI Research',
    desc: 'Deep web exploration, knowledge lookup, and verified citations.',
  },
  {
    title: 'Full PDF & Office Editing Suite',
    desc: 'Edit text, pages, annotations, Word (.docx), Excel (.xlsx), and PowerPoint (.pptx).',
  },
  {
    title: 'Unlimited Batch Office Tools',
    desc: 'Merge, split, compress, rotate, reorder, and convert documents locally on-device.',
  },
  {
    title: 'Offline & Cloud OCR',
    desc: 'Extract text and make scanned documents searchable on-device or via user-configured Cloud AI.',
  },
  {
    title: 'Pro AI Document Assistant',
    desc: 'Multi-page summaries, smart insights, and instant Q&A powered by local or Cloud AI.',
  },
  {
    title: 'Advanced Security & Digital Signing',
    desc: 'Password encryption, PDF lock/unlock, and digital signature workflows.',
  },
];

export default function PricingTablesSection() {
  return (
    <Wrapper>
      {/* MOC Office Primary IAP Section */}
      <HeaderBlock>
        <OverTitle>Google Play In-App Purchases</OverTitle>
        <SectionTitle>MOC Office — Products &amp; Pricing</SectionTitle>
        <Subtitle>
          <strong>MOC Office</strong> is published by <strong>REBELROOT</strong> on Google Play. All three paid{' '}
          <strong>MocOffice Pro</strong> plans grant the exact same Pro entitlement and permanent ad-free experience—they differ only in billing cadence and price.
        </Subtitle>
      </HeaderBlock>

      <PlansGrid>
        {/* Free Tier */}
        <PlanCard>
          <PlanHeader>
            <PlanBadge>Free Tier</PlanBadge>
            <PlanTitle>MOC Office Free</PlanTitle>
            <PlanDesc>Core PDF &amp; Office tools supported by ads</PlanDesc>
          </PlanHeader>
          <PlanPrice>
            $0<span> / forever</span>
          </PlanPrice>
          <PlanMeta>Free download on Google Play · Optional 1-hr ad-free rewarded video</PlanMeta>
          <BenefitList>
            <li>12+ offline PDF &amp; Office tools on-device</li>
            <li>Supported by banner &amp; interstitial ads</li>
            <li>Watch a short video for 1 hour ad-free</li>
            <li>Redeemable promo codes supported in-app</li>
          </BenefitList>
          <PlanAction href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" transparent>
            Get Free on Google Play
          </PlanAction>
        </PlanCard>

        {/* Monthly Plan */}
        <PlanCard>
          <PlanHeader>
            <PlanBadge>3-Day Free Trial</PlanBadge>
            <PlanTitle>Monthly Plan</PlanTitle>
            <PlanDesc>Flexible month-to-month MocOffice Pro access</PlanDesc>
          </PlanHeader>
          <PlanPrice>
            $2.99<span> / month</span>
          </PlanPrice>
          <PlanMeta>
            Product ID: <code>mocoffice_pro_monthly</code> · Auto-renewing subscription
          </PlanMeta>
          <BenefitList>
            <li>3-day free trial (where eligible)</li>
            <li>Permanent 100% ad-free experience</li>
            <li>Full MocOffice Pro entitlement</li>
            <li>Cancel anytime in Google Play</li>
          </BenefitList>
          <PlanAction href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" transparent>
            Subscribe in App
          </PlanAction>
        </PlanCard>

        {/* Annual Plan */}
        <PlanCard featured>
          <PlanHeader>
            <PlanBadge featured>BEST VALUE • SAVE 45%</PlanBadge>
            <PlanTitle>Annual Plan</PlanTitle>
            <PlanDesc>Our recommended yearly MocOffice Pro subscription</PlanDesc>
          </PlanHeader>
          <PlanPrice>
            $19.99<span> / year</span>
          </PlanPrice>
          <PlanMeta>
            $1.66 / mo equiv. · 7-day free trial · <code>mocoffice_pro_yearly</code>
          </PlanMeta>
          <BenefitList>
            <li>7-day free trial (where eligible)</li>
            <li>Permanent 100% ad-free experience</li>
            <li>Full MocOffice Pro entitlement</li>
            <li>Auto-renews yearly · Cancel anytime</li>
          </BenefitList>
          <PlanAction href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            Get Annual Plan in App
          </PlanAction>
        </PlanCard>

        {/* Lifetime License */}
        <PlanCard>
          <PlanHeader>
            <PlanBadge accent>PAY ONCE FOREVER</PlanBadge>
            <PlanTitle>Lifetime License</PlanTitle>
            <PlanDesc>One-time non-consumable purchase with no renewals</PlanDesc>
          </PlanHeader>
          <PlanPrice>
            $39.99<span> one-time</span>
          </PlanPrice>
          <PlanMeta>
            Product ID: <code>mocoffice_pro_lifetime</code> · Non-consumable IAP
          </PlanMeta>
          <BenefitList>
            <li>One-time payment — no recurring charges</li>
            <li>Permanent 100% ad-free experience</li>
            <li>Full MocOffice Pro entitlement</li>
            <li>Tied to your Google Play account</li>
          </BenefitList>
          <PlanAction href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" transparent>
            Unlock Lifetime in App
          </PlanAction>
        </PlanCard>
      </PlansGrid>

      <PricingNote>
        <strong>Pricing &amp; Trial Disclosure:</strong> Prices shown above are standard USD reference/fallback prices. Live localized prices in your currency, applicable taxes, and exact trial offers (such as 3-day, 7-day, 14-day, or 30-day introductory periods configured in Google Play Console) are fetched from Google Play Billing and displayed clearly inside the app before you confirm payment.
      </PricingNote>

      {/* What MocOffice Pro Includes */}
      <FeaturesBreakdown>
        <SubSectionTitle>What MocOffice Pro Unlocks</SubSectionTitle>
        <SubSectionDesc>
          Every paid plan (Monthly, Annual, and Lifetime) activates <strong>MocOffice Pro</strong> and permanently disables all banner, interstitial, and rewarded video ads across MOC Office. Below is the full feature set covered by MocOffice Pro:
        </SubSectionDesc>
        <BenefitsGrid>
          {PRO_FEATURES.map((item) => (
            <BenefitCard key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </BenefitCard>
          ))}
        </BenefitsGrid>
        <DisclosureBox>
          <strong>Entitlement Transparency:</strong> In the current release of MOC Office, upgrading to MocOffice Pro immediately suppresses all banner ads, interstitial ads, and rewarded ad prompts permanently across the app and activates Pro status on your account. Core PDF, Office, OCR, and AI tools remain available on the free tier (ad-supported) so you can evaluate every workflow before upgrading.
        </DisclosureBox>
      </FeaturesBreakdown>

      {/* Full REBELROOT Product Catalog */}
      <CatalogSection>
        <SubSectionTitle>Complete REBELROOT Product Catalog</SubSectionTitle>
        <TableWrapper>
          <CatalogTable>
            <thead>
              <tr>
                <th>Product</th>
                <th>Platform</th>
                <th>Pricing Model</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>MOC Office</strong></td>
                <td>Android (Google Play)</td>
                <td>Free (Ad-Supported) + MocOffice Pro IAP ($2.99/mo, $19.99/yr, $39.99 lifetime)</td>
                <td>
                  <NextLink href="/mocoffice" passHref>
                    <a>View MOC Office &rarr;</a>
                  </NextLink>
                </td>
              </tr>
              <tr>
                <td><strong>Omni Browser</strong></td>
                <td>Android &amp; Desktop</td>
                <td>Free &amp; Open Source</td>
                <td>
                  <NextLink href="/omnibrowser" passHref>
                    <a>View Omni Browser &rarr;</a>
                  </NextLink>
                </td>
              </tr>
              <tr>
                <td><strong>MOCNovel</strong></td>
                <td>Web (Beta)</td>
                <td>Free</td>
                <td>
                  <NextLink href="/mocnovel" passHref>
                    <a>View MOCNovel &rarr;</a>
                  </NextLink>
                </td>
              </tr>
              <tr>
                <td><strong>CampCart</strong></td>
                <td>Web</td>
                <td>Free Campus Platform</td>
                <td>
                  <NextLink href="/campcart" passHref>
                    <a>View CampCart &rarr;</a>
                  </NextLink>
                </td>
              </tr>
              <tr>
                <td><strong>Openved (Ved Astra)</strong></td>
                <td>Android &amp; Web</td>
                <td>Free</td>
                <td>
                  <NextLink href="/vedastra" passHref>
                    <a>View Openved &rarr;</a>
                  </NextLink>
                </td>
              </tr>
              <tr>
                <td><strong>RootLock</strong></td>
                <td>Android</td>
                <td>Free &amp; Open Source</td>
                <td>
                  <NextLink href="/rootlock" passHref>
                    <a>View RootLock &rarr;</a>
                  </NextLink>
                </td>
              </tr>
            </tbody>
          </CatalogTable>
        </TableWrapper>
      </CatalogSection>

      {/* Legal & Billing Policy Links */}
      <PolicyStrip>
        <p>
          <strong>Billing, Refunds &amp; Support:</strong> All MOC Office purchases are governed by our{' '}
          <NextLink href="/terms-and-conditions" passHref>
            <a>Terms &amp; Conditions</a>
          </NextLink>
          ,{' '}
          <NextLink href="/refund-policy" passHref>
            <a>Refund &amp; Cancellation Policy</a>
          </NextLink>
          , and{' '}
          <NextLink href="/mocoffice/privacy-policy" passHref>
            <a>MOC Office Privacy Policy</a>
          </NextLink>
          . Need help or voluntary community sponsorship options? Visit{' '}
          <NextLink href="/support" passHref>
            <a>Support &amp; Feedback</a>
          </NextLink>{' '}
          or{' '}
          <NextLink href="/contact" passHref>
            <a>Contact Us</a>
          </NextLink>
          .
        </p>
      </PolicyStrip>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  & > *:not(:first-child) {
    margin-top: 6rem;
  }
`;

const HeaderBlock = styled.div`
  text-align: center;
  max-width: 82rem;
  margin: 0 auto;
`;

const Subtitle = styled.p`
  font-size: 1.8rem;
  line-height: 1.6;
  opacity: 0.85;
  margin-top: 2rem;
`;

const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2.4rem;
  align-items: stretch;

  ${media('<=desktop')} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${media('<=tablet')} {
    grid-template-columns: 1fr;
  }
`;

const PlanCard = styled.div<{ featured?: boolean }>`
  display: flex;
  flex-direction: column;
  padding: 3rem 2.4rem;
  background: rgb(var(--cardBackground));
  border: ${(p) => (p.featured ? '2px solid rgb(var(--primary))' : '1px solid rgba(var(--text), 0.1)')};
  border-radius: 1.4rem;
  box-shadow: ${(p) => (p.featured ? 'var(--shadow-lg)' : 'var(--shadow-md)')};
  text-align: left;
`;

const PlanHeader = styled.div`
  margin-bottom: 1.8rem;
`;

const PlanBadge = styled.span<{ featured?: boolean; accent?: boolean }>`
  display: inline-block;
  font-size: 1.15rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 0.4rem 1rem;
  border-radius: 2rem;
  margin-bottom: 1.2rem;
  background: ${(p) =>
    p.featured
      ? 'rgb(var(--primary))'
      : p.accent
      ? 'rgba(76, 175, 80, 0.15)'
      : 'rgba(var(--text), 0.08)'};
  color: ${(p) => (p.featured ? '#ffffff' : p.accent ? '#4CAF50' : 'rgb(var(--text))')};
`;

const PlanTitle = styled.h3`
  font-size: 2.4rem;
  font-weight: 800;
  margin-bottom: 0.6rem;
`;

const PlanDesc = styled.p`
  font-size: 1.45rem;
  opacity: 0.75;
  line-height: 1.5;
`;

const PlanPrice = styled.div`
  font-size: 3.4rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 0.8rem;

  span {
    font-size: 1.5rem;
    font-weight: 500;
    opacity: 0.75;
  }
`;

const PlanMeta = styled.p`
  font-size: 1.25rem;
  opacity: 0.7;
  margin-bottom: 2rem;
  line-height: 1.5;

  code {
    font-size: 1.2rem;
    background: rgba(var(--text), 0.07);
    padding: 0.15rem 0.4rem;
    border-radius: 0.3rem;
  }
`;

const BenefitList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 2.4rem 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;

  li {
    font-size: 1.45rem;
    line-height: 1.5;
    padding-left: 2rem;
    position: relative;
    opacity: 0.88;

    &::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: rgb(var(--primary));
      font-weight: 800;
    }
  }
`;

const PlanAction = styled(Button)`
  width: 100%;
  text-align: center;
  justify-content: center;
`;

const PricingNote = styled.p`
  font-size: 1.5rem;
  line-height: 1.6;
  background: rgb(var(--secondBackground));
  border: 1px solid rgba(var(--text), 0.08);
  border-radius: 1rem;
  padding: 2rem 2.4rem;
  opacity: 0.9;
`;

const FeaturesBreakdown = styled.div``;

const SubSectionTitle = styled.h2`
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 1.2rem;
  text-align: center;
`;

const SubSectionDesc = styled.p`
  font-size: 1.7rem;
  line-height: 1.6;
  opacity: 0.8;
  max-width: 78rem;
  margin: 0 auto 3.5rem auto;
  text-align: center;
`;

const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;

  ${media('<=desktop')} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${media('<=tablet')} {
    grid-template-columns: 1fr;
  }
`;

const BenefitCard = styled.div`
  background: rgb(var(--secondBackground));
  border: 1px solid rgba(var(--text), 0.08);
  border-radius: 1rem;
  padding: 2.2rem;

  h4 {
    font-size: 1.7rem;
    font-weight: 700;
    color: rgb(var(--primary));
    margin-bottom: 0.8rem;
  }

  p {
    font-size: 1.45rem;
    line-height: 1.55;
    opacity: 0.82;
  }
`;

const DisclosureBox = styled.p`
  margin-top: 2.8rem;
  font-size: 1.45rem;
  line-height: 1.6;
  padding: 1.8rem 2.2rem;
  border-left: 4px solid rgb(var(--primary));
  background: rgba(var(--primary), 0.06);
  border-radius: 0.6rem;
`;

const CatalogSection = styled.div``;

const TableWrapper = styled.div`
  overflow-x: auto;
  margin-top: 2.5rem;
  border: 1px solid rgba(var(--text), 0.08);
  border-radius: 1rem;
`;

const CatalogTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 1.5rem;

  th,
  td {
    padding: 1.5rem 2rem;
    border-bottom: 1px solid rgba(var(--text), 0.08);
    text-align: left;
  }

  th {
    background: rgb(var(--secondBackground));
    font-weight: 700;
  }

  tr:last-child td {
    border-bottom: none;
  }

  a {
    color: rgb(var(--primary));
    text-decoration: none;
    font-weight: 600;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const PolicyStrip = styled.div`
  background: rgb(var(--secondBackground));
  border: 1px solid rgba(var(--text), 0.08);
  border-radius: 1rem;
  padding: 2.2rem 2.6rem;
  font-size: 1.55rem;
  line-height: 1.6;

  a {
    color: rgb(var(--primary));
    font-weight: 600;
    text-decoration: underline;
  }
`;
