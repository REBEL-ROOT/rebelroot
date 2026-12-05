import NextLink from 'next/link';
import styled from 'styled-components';
import Page from 'components/Page';
import RichText from 'components/RichText';

export default function PrivacyPolicyPage() {
  return (
    <Page title="Privacy Policy" description="Read the official REBELROOT Privacy Policy. Learn how our local-first architecture, Google Play Billing, and customer data practices protect your privacy.">
      <PrivacyPolicyContainer>
        <RichText>
          <h2>Our Commitment to Privacy</h2>
          <p>
            <strong>REBELROOT</strong> (Garh Rd, Meerut 250104, Uttar Pradesh, India) is an independent, developer-led software collective and business. We design our software around a core principle: <strong>digital sovereignty</strong>. We believe that your data belongs entirely to you.
          </p>

          <h3>1. Zero Document Ingestion &amp; Local-First Storage</h3>
          <p>
            We do not inspect, log, aggregate, or sell your document contents, browsing history, read lists, or personal files. By default, all user data—such as documents, annotations, bookmarks, reading history, and preferences—is stored directly on your physical device. For productivity tools like <strong>MOC Office</strong>, document manipulation, PDF conversions, and local AI summarization run completely on-device without remote document uploads.
          </p>

          <h3>2. Optional Cloud AI &amp; User-Initiated Requests</h3>
          <p>
            If you choose to use optional user-initiated Cloud AI capabilities, only the specific excerpt or prompt you select is transmitted over encrypted HTTPS directly to the configured AI provider. REBELROOT servers never store or train models on your private documents.
          </p>

          <h3>3. In-App Purchases, Google Play Billing &amp; Advertising</h3>
          <p>
            For products offering paid upgrades on Google Play (such as <strong>MocOffice Pro</strong> in MOC Office):
          </p>
          <ul>
            <li>
              <strong>Payment Processing:</strong> All in-app purchases and subscriptions are processed securely by <strong>Google Play Billing</strong>. REBELROOT does not collect, process, or store your credit card numbers, UPI IDs, bank account numbers, or billing addresses. We only receive non-financial purchase status and entitlement tokens from Google Play to unlock Pro features on your device.
            </li>
            <li>
              <strong>Free Tier Advertising (MOC Office):</strong> The free tier of MOC Office displays ads (banner, interstitial, and optional rewarded video ads for 1-hour ad-free access). Upgrading to any MocOffice Pro plan permanently removes all advertisements.
            </li>
          </ul>

          <h3>4. Product-Specific Policies &amp; Legal Terms</h3>
          <p>
            For detailed permissions, advertising/billing disclosures, and Google Play Data Safety declarations per application, please refer to:
          </p>
          <ul>
            <li><NextLink href="/mocoffice/privacy-policy" passHref><a>MOC OFFICE Privacy Policy &amp; Data Safety</a></NextLink></li>
            <li><NextLink href="/omnibrowser/privacy-policy" passHref><a>Omni Browser Privacy Policy &amp; Data Safety</a></NextLink></li>
            <li><NextLink href="/vedastra/privacy-policy" passHref><a>Openved / Ved Astra Privacy Policy &amp; Data Safety</a></NextLink></li>
            <li><NextLink href="/terms-and-conditions" passHref><a>Terms &amp; Conditions</a></NextLink></li>
            <li><NextLink href="/refund-policy" passHref><a>Refund &amp; Cancellation Policy</a></NextLink></li>
          </ul>

          <h3>5. Contact &amp; Data Inquiries</h3>
          <p>
            For privacy questions, customer support, or data inquiries, contact <strong>REBELROOT</strong> at{' '}
            <a href="mailto:support@rebelroot.xyz">support@rebelroot.xyz</a> or visit{' '}
            <NextLink href="/contact" passHref><a>rebelroot.xyz/contact</a></NextLink>.
          </p>

        </RichText>
      </PrivacyPolicyContainer>
    </Page>
  );
}

const PrivacyPolicyContainer = styled.div`
  max-width: 90rem;
  margin: auto;
  overflow-x: auto;
`;
