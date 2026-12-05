import NextLink from 'next/link';
import styled from 'styled-components';
import Container from 'components/Container';
import { media } from 'utils/media';

import Logo from 'components/Logo';

type SingleFooterListItem = { title: string; href: string };
type FooterListItems = SingleFooterListItem[];
type SingleFooterList = { title: string; items: FooterListItems };
type FooterItems = SingleFooterList[];

const footerItems: FooterItems = [
  {
    title: 'Legal & Policies',
    items: [
      { title: 'Terms & Conditions', href: '/terms-and-conditions' },
      { title: 'Privacy Policy', href: '/privacy-policy' },
      { title: 'MOC Office Privacy Policy', href: '/mocoffice/privacy-policy' },
      { title: 'Refund & Cancellation', href: '/refund-policy' },
      { title: 'Cookies Policy', href: '/cookies-policy' },
    ],
  },
  {
    title: 'Products & Pricing',
    items: [
      { title: 'Products & Pricing', href: '/pricing' },
      { title: 'MOC Office', href: '/mocoffice' },
      { title: 'Omni Browser', href: '/omnibrowser' },
      { title: 'MOCNovel', href: '/mocnovel' },
      { title: 'CampCart', href: '/campcart' },
      { title: 'Openved', href: '/vedastra' },
      { title: 'RootLock', href: '/rootlock' },
    ],
  },
  {
    title: 'Company',
    items: [
      { title: 'About Us', href: '/about' },
      { title: 'Contact Us', href: '/contact' },
      { title: 'Support & Feedback', href: '/support' },
      { title: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { title: 'Omni Browser Privacy', href: '/omnibrowser/privacy-policy' },
      { title: 'Openved Privacy', href: '/vedastra/privacy-policy' },
      { title: 'GitHub Organization', href: 'https://github.com/rebelroot' },
      { title: 'LinkedIn', href: 'https://www.linkedin.com/company/rebelroot/' },
    ],
  },
];

export default function Footer() {
  return (
    <FooterWrapper>
      <Container>
        <FooterBrandSection>
          <NextLink href="/" passHref>
            <a>
              <Logo height={52} variant="light" />
            </a>
          </NextLink>
          <FooterBrandText>
            REBELROOT — Garh Rd, Meerut 250104, Uttar Pradesh, India · Support: support@rebelroot.xyz
          </FooterBrandText>
        </FooterBrandSection>

        <ListContainer>
          {footerItems.map((singleItem) => (
            <FooterList key={singleItem.title} {...singleItem} />
          ))}
        </ListContainer>
        <BottomBar>
          <ShareBar>
            <NextLink href="https://github.com/rebelroot" passHref>
              <a aria-label="GitHub" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', verticalAlign: 'middle' }}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
              </a>
            </NextLink>
            <NextLink href="https://www.linkedin.com/company/rebelroot/" passHref>
              <a aria-label="LinkedIn" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', verticalAlign: 'middle' }}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              </a>
            </NextLink>
          </ShareBar>
          <Copyright>&copy; Copyright {new Date().getFullYear()} REBELROOT. All rights reserved.</Copyright>
        </BottomBar>
      </Container>
    </FooterWrapper>
  );
}

function FooterList({ title, items }: SingleFooterList) {
  return (
    <ListWrapper>
      <ListHeader>{title}</ListHeader>
      {items.map((singleItem) => (
        <ListItem key={singleItem.href} {...singleItem} />
      ))}
    </ListWrapper>
  );
}

function ListItem({ title, href }: SingleFooterListItem) {
  return (
    <ListItemWrapper>
      <NextLink href={href} passHref>
        <a>{title}</a>
      </NextLink>
    </ListItemWrapper>
  );
}

const FooterWrapper = styled.div`
  padding-top: 10rem;
  padding-bottom: 4rem;
  background: rgb(var(--secondary));
  color: rgb(var(--textSecondary));
`;

const ListContainer = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
`;

const ListHeader = styled.p`
  font-weight: bold;
  font-size: 2.25rem;
  margin-bottom: 2.5rem;
`;

const ListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 5rem;
  margin-right: 5rem;

  & > *:not(:first-child) {
    margin-top: 1rem;
  }

  ${media('<=tablet')} {
    flex: 0 40%;
    margin-right: 1.5rem;
  }

  ${media('<=phone')} {
    flex: 0 100%;
    margin-right: 0rem;
  }
`;

const ListItemWrapper = styled.p`
  font-size: 1.6rem;

  a {
    text-decoration: none;
    color: rgba(var(--textSecondary), 0.75);
  }
`;

const ShareBar = styled.div`
  & > *:not(:first-child) {
    margin-left: 1rem;
  }
`;

const Copyright = styled.p`
  font-size: 1.5rem;
  margin-top: 0.5rem;
`;

const BottomBar = styled.div`
  margin-top: 6rem;
  display: flex;
  justify-content: space-between;
  align-items: center;

  ${media('<=tablet')} {
    flex-direction: column;
  }
`;

const FooterBrandSection = styled.div`
  margin-bottom: 4rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;

  a {
    text-decoration: none;
  }
`;

const FooterBrandText = styled.p`
  font-size: 1.5rem;
  max-width: 50rem;
  color: rgba(var(--textSecondary), 0.7);
  line-height: 1.6;
`;
