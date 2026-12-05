import NextLink from 'next/link';
import styled from 'styled-components';
import Page from 'components/Page';
import RichText from 'components/RichText';

export default function TermsAndConditionsPage() {
  return (
    <Page
      title="Terms & Conditions"
      description="Rules governing the use of REBELROOT applications, websites, and in-app purchases on Google Play, including MOC Office Pro."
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
            These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your access to and use of the websites, software applications, and digital products published by <strong>REBELROOT</strong> (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), including <strong>MOC Office</strong> (<code>com.rebelroot.mocoffice</code>) and any associated in-app purchases made through Google Play. By downloading, installing, accessing, or purchasing any REBELROOT product, you agree to be bound by these Terms.
          </IntroParagraph>

          <hr />

          <h2>1. Scope &amp; Products Covered</h2>
          <p>
            REBELROOT develops and publishes privacy-first software applications including <strong>MOC Office</strong>, Omni Browser, MOCNovel, CampCart, Openved, and RootLock. <strong>MOC Office</strong> is our flagship Android PDF &amp; document suite distributed on Google Play with both a free tier and optional paid in-app upgrades (&ldquo;MocOffice Pro&rdquo;).
          </p>

          <h2>2. In-App Purchases, Subscriptions &amp; Pricing (MOC Office)</h2>
          <p>
            MOC Office offers optional paid plans (&ldquo;MocOffice Pro&rdquo;) via Google Play Billing. All three paid plans unlock the same Pro entitlement (permanent ad-free experience and MocOffice Pro status) and differ only in billing cycle and price:
          </p>

          <TableWrapper>
            <StyledTable>
              <thead>
                <tr>
                  <th>Plan Name</th>
                  <th>Google Play Product ID</th>
                  <th>Billing Type</th>
                  <th>Standard USD Reference Price</th>
                  <th>Free Trial</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Annual Plan</strong></td>
                  <td><code>mocoffice_pro_yearly</code></td>
                  <td>Auto-renewing Subscription</td>
                  <td>$19.99 / year ($1.66 / mo equiv.)</td>
                  <td>7-day free trial (where eligible)</td>
                </tr>
                <tr>
                  <td><strong>Monthly Plan</strong></td>
                  <td><code>mocoffice_pro_monthly</code></td>
                  <td>Auto-renewing Subscription</td>
                  <td>$2.99 / month</td>
                  <td>3-day free trial (where eligible)</td>
                </tr>
                <tr>
                  <td><strong>Lifetime License</strong></td>
                  <td><code>mocoffice_pro_lifetime</code></td>
                  <td>One-time Purchase (Non-consumable)</td>
                  <td>$39.99 one-time</td>
                  <td>No trial</td>
                </tr>
              </tbody>
            </StyledTable>
          </TableWrapper>

          <ul>
            <li>
              <strong>Localized Pricing:</strong> Actual prices, applicable taxes, currency conversion, and promotional trial durations (such as 3-day, 7-day, 14-day, or 30-day introductory offers) are fetched directly from Google Play Console and displayed in your local currency on the Google Play checkout sheet prior to purchase confirmation. The USD prices above serve as standard reference/fallback pricing.
            </li>
            <li>
              <strong>Auto-Renewal:</strong> Monthly and Annual subscriptions automatically renew at the end of each billing cycle unless canceled at least 24 hours before the renewal date via your Google Play Store account settings.
            </li>
            <li>
              <strong>Free Trials:</strong> Where a free trial is offered, you will not be charged during the trial window. Unless you cancel before the trial ends, the subscription automatically converts into a paid subscription at the applicable rate shown at checkout.
            </li>
            <li>
              <strong>Lifetime License:</strong> The Lifetime License is a one-time, non-consumable purchase tied to your Google Play account for the supported lifecycle of the MOC Office application on Android.
            </li>
          </ul>

          <h2>3. Payment Processing &amp; Billing</h2>
          <p>
            All in-app purchases and subscriptions for MOC Office are processed exclusively through <strong>Google Play Billing</strong>. REBELROOT does not directly collect, process, or store your credit card numbers, UPI credentials, bank details, or billing addresses. All financial transactions are subject to Google Play&apos;s Terms of Service and payment processing policies.
          </p>

          <h2>4. Free Tier, Rewarded Ad-Free Option &amp; Promotional Codes</h2>
          <ul>
            <li>
              <strong>Free Tier:</strong> MOC Office can be downloaded and used for free with ad support (banner and interstitial ads).
            </li>
            <li>
              <strong>Rewarded Video Option:</strong> Free-tier users may optionally choose to watch a short rewarded video advertisement to unlock temporary ad-free usage for 1 hour.
            </li>
            <li>
              <strong>Promotional Codes:</strong> REBELROOT may periodically issue promotional codes granting Pro entitlement. Promotional unlocks carry no cash value, are non-transferable, and are ineligible for monetary refunds.
            </li>
          </ul>

          <h2>5. Refunds &amp; Cancellations</h2>
          <p>
            Subscription cancellations and refund eligibility are governed by our{' '}
            <NextLink href="/refund-policy" passHref>
              <a>Refund &amp; Cancellation Policy</a>
            </NextLink>{' '}
            and Google Play&apos;s refund rules. You may cancel an active subscription at any time from Google Play Store &rarr; <em>Payments &amp; subscriptions</em> &rarr; <em>Subscriptions</em>.
          </p>

          <h2>6. License, Open-Source Components &amp; Acceptable Use</h2>
          <ul>
            <li>
              <strong>License Grant:</strong> Subject to your compliance with these Terms, REBELROOT grants you a personal, non-exclusive, non-transferable, revocable license to use our applications on compatible devices you own or control.
            </li>
            <li>
              <strong>Open-Source Software:</strong> Portions of REBELROOT software are released under open-source licenses (such as GPL-3.0 or MIT) and incorporate third-party open-source libraries. Nothing in these Terms restricts rights expressly granted under applicable open-source licenses; however, REBELROOT&apos;s trademarks, brand assets, and paid Google Play Pro entitlements remain subject to these Terms.
            </li>
            <li>
              <strong>Prohibited Conduct:</strong> You agree not to abuse, bypass, spoof, or tamper with Google Play Billing verification, distribute fraudulent purchase tokens, or use our applications in violation of applicable laws.
            </li>
          </ul>

          <h2>7. Privacy &amp; Customer Data</h2>
          <p>
            Your documents and personal data are handled strictly in accordance with our{' '}
            <NextLink href="/privacy-policy" passHref>
              <a>Privacy Policy</a>
            </NextLink>{' '}
            and the{' '}
            <NextLink href="/mocoffice/privacy-policy" passHref>
              <a>MOC Office Privacy Policy &amp; Data Safety</a>
            </NextLink>.
          </p>

          <h2>8. Disclaimers &amp; Limitation of Liability</h2>
          <p>
            Our applications and services are provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind, whether express or implied. Because MOC Office processes documents locally on your device, you are solely responsible for maintaining backups of your important files. To the maximum extent permitted by applicable law, REBELROOT shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or loss of data arising out of your use of our products. In any event, our total aggregate liability for any claim related to a paid purchase shall not exceed the amount you actually paid for the applicable product in the twelve (12) months preceding the claim.
          </p>

          <h2>9. Governing Law &amp; Jurisdiction</h2>
          <p>
            These Terms are governed by and construed in accordance with the laws of India, without regard to conflict of law principles. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the competent courts located in Meerut, Uttar Pradesh, India.
          </p>

          <h2>10. Changes to These Terms</h2>
          <p>
            We may update these Terms from time to time to reflect new features, pricing changes, or legal requirements. Updated Terms take effect upon posting on this page with a revised Effective Date.
          </p>

          <h2>11. Contact Information</h2>
          <p>
            For questions regarding these Terms, licensing, or Google Play purchases, please contact:
          </p>
          <ul>
            <li><strong>Business Name:</strong> REBELROOT</li>
            <li><strong>Address:</strong> Garh Rd, Meerut 250104, Uttar Pradesh, India</li>
            <li><strong>Email:</strong> <a href="mailto:support@rebelroot.xyz">support@rebelroot.xyz</a></li>
            <li>
              <strong>Contact Page:</strong>{' '}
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
