import NextLink from 'next/link';
import styled from 'styled-components';
import Page from 'components/Page';
import RichText from 'components/RichText';

export default function RefundPolicyPage() {
  return (
    <Page
      title="Refund & Cancellation Policy"
      description="Clear refund eligibility, subscription cancellation instructions, and processing timelines for REBELROOT and MOC Office Google Play in-app purchases."
    >
      <PolicyContainer>
        <RichText>
          <MetaDataBlock>
            <p><strong>Effective Date:</strong> December 5, 2026</p>
            <p><strong>Legal Business Name:</strong> REBELROOT</p>
            <p><strong>Address:</strong> Garh Rd, Meerut 250104, Uttar Pradesh, India</p>
            <p><strong>Support Email:</strong> <a href="mailto:support@rebelroot.xyz">support@rebelroot.xyz</a></p>
          </MetaDataBlock>

          <IntroParagraph>
            At <strong>REBELROOT</strong>, we want every customer purchasing <strong>MocOffice Pro</strong> or any digital upgrade through Google Play to have a transparent and fair experience. This Refund &amp; Cancellation Policy outlines how subscriptions are canceled, when refunds are eligible, and the timelines for processing.
          </IntroParagraph>

          <hr />

          <h2>1. Covered In-App Purchases (MOC Office)</h2>
          <p>
            All paid upgrades for <strong>MOC Office</strong> (<code>com.rebelroot.mocoffice</code>) are billed and managed through <strong>Google Play Billing</strong>:
          </p>
          <ul>
            <li><strong>Monthly Plan</strong> (<code>mocoffice_pro_monthly</code>) — Auto-renewing subscription ($2.99/month USD fallback; 3-day free trial where eligible).</li>
            <li><strong>Annual Plan</strong> (<code>mocoffice_pro_yearly</code>) — Auto-renewing subscription ($19.99/year USD fallback; 7-day free trial where eligible).</li>
            <li><strong>Lifetime License</strong> (<code>mocoffice_pro_lifetime</code>) — One-time, non-consumable purchase ($39.99 one-time USD fallback).</li>
          </ul>

          <h2>2. Subscription Cancellation Policy</h2>
          <p>
            You may cancel a Monthly or Annual subscription at any time. Canceling stops future automatic renewals—you will continue to retain your MocOffice Pro benefits until the end of your current paid billing period or free trial.
          </p>
          <ol>
            <li>Open the <strong>Google Play Store</strong> app on your Android device (make sure you are signed in to the Google account used for purchase).</li>
            <li>Tap your profile icon &rarr; <strong>Payments &amp; subscriptions</strong> &rarr; <strong>Subscriptions</strong>.</li>
            <li>Select <strong>MOC Office</strong> and tap <strong>Cancel subscription</strong>.</li>
          </ol>
          <p>
            <strong>Free Trial Cancellations:</strong> To avoid being charged after a 3-day or 7-day free trial, please cancel at least 24 hours before the trial period expires. Uninstalling the app does not automatically cancel a Google Play subscription.
          </p>

          <h2>3. Refund Eligibility &amp; Timelines</h2>

          <TableWrapper>
            <StyledTable>
              <thead>
                <tr>
                  <th>Purchase / Scenario</th>
                  <th>Eligibility Window</th>
                  <th>How to Request</th>
                  <th>Processing Timeline</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Standard Google Play Self-Service Refund</strong></td>
                  <td>Within <strong>48 hours</strong> of purchase</td>
                  <td>Request directly via <a href="https://play.google.com/store/account/orderhistory" target="_blank" rel="noopener noreferrer">Google Play Order History</a></td>
                  <td>Reviewed by Google Play typically within 1–4 business days.</td>
                </tr>
                <tr>
                  <td><strong>Duplicate Charge, Failed Entitlement, or Technical Defect</strong></td>
                  <td>Within <strong>7 days</strong> of purchase (Subscriptions &amp; Lifetime License)</td>
                  <td>Email <a href="mailto:support@rebelroot.xyz">support@rebelroot.xyz</a> with your Google Play Order ID (<code>GPA.xxxx-...</code>)</td>
                  <td>REBELROOT reviews within <strong>2–3 business days</strong>; approved refunds reflect in <strong>5–10 business days</strong>.</td>
                </tr>
                <tr>
                  <td><strong>Accidental Subscription Renewal</strong></td>
                  <td>Within <strong>48 hours</strong> of renewal charge</td>
                  <td>Google Play Order History or email <a href="mailto:support@rebelroot.xyz">support@rebelroot.xyz</a></td>
                  <td>Reviewed within <strong>2–3 business days</strong>; approved refunds reflect in <strong>5–10 business days</strong>.</td>
                </tr>
              </tbody>
            </StyledTable>
          </TableWrapper>

          <p>
            <strong>Note on Payment Method Timelines:</strong> Because all transactions are processed by Google Play Billing, approved refunds are returned to your original payment method (UPI, debit/credit card, Google Play balance, or net banking). Final settlement time (typically <strong>5–10 business days</strong>) depends on Google Play and your bank or card issuer.
          </p>

          <h2>4. Non-Refundable Situations</h2>
          <ul>
            <li>Partial-period refunds for active monthly or annual subscriptions canceled mid-cycle after the eligible refund window (you keep Pro access until the cycle ends).</li>
            <li>Promotional codes or free 1-hour rewarded video ad-free unlocks, which carry no monetary charge.</li>
            <li>Purchases made through unauthorized third-party sources outside Google Play.</li>
          </ul>

          <h2>5. Restoring Purchases</h2>
          <p>
            If you reinstalled MOC Office, switched Android devices, or do not see your MocOffice Pro status after payment, tap <strong>Restore Purchases</strong> inside the app while signed in to the same Google Play account. If the issue persists, contact us before requesting a duplicate purchase.
          </p>

          <h2>6. How to Contact Us for Refunds or Billing Help</h2>
          <p>
            Please include your <strong>Google Play Order ID</strong> (found in your Google Play confirmation email, formatted as <code>GPA.XXXX-XXXX-XXXX-XXXXX</code>), the email address associated with your Google Play account, and a brief description of the issue:
          </p>
          <ul>
            <li><strong>Business Name:</strong> REBELROOT</li>
            <li><strong>Address:</strong> Garh Rd, Meerut 250104, Uttar Pradesh, India</li>
            <li><strong>Support Email:</strong> <a href="mailto:support@rebelroot.xyz">support@rebelroot.xyz</a></li>
            <li>
              <strong>Contact Form:</strong>{' '}
              <NextLink href="/contact" passHref>
                <a>rebelroot.xyz/contact</a>
              </NextLink>
            </li>
          </ul>
        </RichText>
      </PolicyContainer>
    </Page>
  );
}

const PolicyContainer = styled.div`
  max-width: 90rem;
  margin: auto;
  overflow-x: auto;
`;

const MetaDataBlock = styled.div`
  background: rgb(var(--secondBackground));
  padding: 2rem;
  border-radius: 0.8rem;
  border: 1px solid rgba(var(--text), 0.08);
  margin-bottom: 3rem;

  p {
    margin: 0.5rem 0;
    font-size: 1.6rem;
  }
`;

const IntroParagraph = styled.p`
  font-size: 2rem;
  line-height: 1.6;
  opacity: 0.9;
  font-weight: 500;
  margin-bottom: 3rem;
`;

const TableWrapper = styled.div`
  overflow-x: auto;
  margin: 3rem 0;
  border: 1px solid rgba(var(--text), 0.08);
  border-radius: 0.8rem;
`;

const StyledTable = styled.table`
  width: 100% !important;
  border-collapse: collapse !important;
  font-size: 1.5rem;

  th,
  td {
    padding: 1.5rem 2rem !important;
    border: 1px solid rgba(var(--text), 0.08) !important;
    text-align: left;
    vertical-align: top;
  }

  tr:nth-child(even) {
    background: rgba(var(--text), 0.04) !important;
  }

  tr:nth-child(odd) {
    background: transparent !important;
  }

  th {
    background: rgba(var(--secondary), 0.2) !important;
    font-weight: bold;
    color: rgb(var(--text)) !important;
  }

  tr:last-child td {
    border-bottom: 1px solid rgba(var(--text), 0.08) !important;
  }
`;
