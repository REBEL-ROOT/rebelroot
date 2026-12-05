import NextLink from 'next/link';
import styled from 'styled-components';
import Accordion from 'components/Accordion';
import SectionTitle from 'components/SectionTitle';

export default function FaqSection() {
  return (
    <Wrapper>
      <SectionTitle>Pricing &amp; Billing FAQ</SectionTitle>
      <Accordion title="What am I purchasing when I upgrade to MocOffice Pro?">
        Upgrading to MocOffice Pro (Monthly, Annual, or Lifetime) permanently removes all banner, interstitial, and rewarded video ads in MOC Office and activates Pro entitlement on your Google Play account. All three paid plans provide the exact same MocOffice Pro features and differ only in billing cadence and price.
      </Accordion>
      <Accordion title="How do the 3-day and 7-day free trials work?">
        When eligible, the Monthly Plan includes a 3-day free trial and the Annual Plan includes a 7-day free trial (with localized trial durations shown directly on Google Play&apos;s checkout sheet). You will not be charged during the trial, and you can cancel anytime in Google Play Store &rarr; Subscriptions before the trial ends to avoid renewal billing.
      </Accordion>
      <Accordion title="Why might the price in the app differ from the USD reference price?">
        MOC Office fetches live localized pricing and introductory offers directly from Google Play Console in your local currency (including applicable regional taxes). The USD prices listed ($2.99/month, $19.99/year, and $39.99 one-time) are standard reference prices used when Play Console details are unavailable.
      </Accordion>
      <Accordion title="Can I use MOC Office without paying?">
        Yes. MOC Office offers a free tier with offline PDF &amp; Office tools supported by ads. Free-tier users can also watch a short rewarded video inside the app to enjoy temporary ad-free usage for 1 hour.
      </Accordion>
      <Accordion title="How do refunds and cancellations work?">
        All payments are processed through Google Play Billing. You can cancel subscriptions anytime in Google Play, and eligible refunds are handled via Google Play or by contacting{' '}
        <a href="mailto:support@rebelroot.xyz">support@rebelroot.xyz</a> with your Order ID. See our full{' '}
        <NextLink href="/refund-policy" passHref>
          <a>Refund &amp; Cancellation Policy</a>
        </NextLink>{' '}
        and{' '}
        <NextLink href="/terms-and-conditions" passHref>
          <a>Terms &amp; Conditions</a>
        </NextLink>
        .
      </Accordion>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  margin-top: 12rem;
  & > *:not(:first-child) {
    margin-top: 3rem;
  }
`;
