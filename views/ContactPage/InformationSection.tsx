import NextLink from 'next/link';
import styled from 'styled-components';

export default function InformationSection() {
  return (
    <Wrapper>
      <h3>Business &amp; Support Info</h3>
      <InfoBlock>
        <p>
          <span>Business Name:</span> REBELROOT
        </p>
        <p>
          <span>Business Address:</span> Garh Rd, Meerut 250104, Uttar Pradesh, India
        </p>
        <p>
          <span>Support Email:</span>{' '}
          <a href="mailto:support@rebelroot.xyz">support@rebelroot.xyz</a>
        </p>
        <p>
          <span>Support Hours:</span> Monday – Saturday, 10:00 AM – 6:00 PM IST (Response within 24–48 business hours)
        </p>
      </InfoBlock>

      <PolicyLinks>
        <h4>Billing &amp; Legal Policies</h4>
        <ul>
          {/* <li>
            <NextLink href="/pricing" passHref>
              <a>Products &amp; Pricing (MOC Office IAP)</a>
            </NextLink>
          </li> */}
          <li>
            <NextLink href="/terms-and-conditions" passHref>
              <a>Terms &amp; Conditions</a>
            </NextLink>
          </li>
          <li>
            <NextLink href="/refund-policy" passHref>
              <a>Refund &amp; Cancellation Policy</a>
            </NextLink>
          </li>
          <li>
            <NextLink href="/privacy-policy" passHref>
              <a>Privacy Policy</a>
            </NextLink>
          </li>
        </ul>
      </PolicyLinks>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  flex: 1;
  margin-right: 3rem;
  margin-bottom: 3rem;

  h3 {
    font-size: 2.5rem;
    margin-bottom: 2rem;
  }

  h4 {
    font-size: 1.8rem;
    margin-bottom: 1.2rem;
  }

  p {
    font-weight: normal;
    font-size: 1.6rem;
    line-height: 1.6;
    color: rgba(var(--text), 0.75);
  }

  span {
    opacity: 1;
    font-weight: 600;
    color: rgba(var(--text), 1);
  }

  a {
    color: rgb(var(--primary));
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const InfoBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  margin-bottom: 3rem;
`;

const PolicyLinks = styled.div`
  padding-top: 2rem;
  border-top: 1px solid rgba(var(--text), 0.1);

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    font-size: 1.5rem;
  }
`;
