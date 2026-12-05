import Head from 'next/head';
import NextLink from 'next/link';
import styled from 'styled-components';
import Button from 'components/Button';
import Container from 'components/Container';
import OverTitle from 'components/OverTitle';
import Page from 'components/Page';
import SectionTitle from 'components/SectionTitle';
import { media } from 'utils/media';

export default function AboutPage() {
  return (
    <Page
      title="About REBELROOT (Rebel Root) | Privacy-First Software & Products"
      description="REBELROOT is an independent software business and developer-led collective building privacy-first applications including MOC Office, Omni Browser, MOCNovel, CampCart, Openved, and RootLock."
      keywords="About RebelRoot, About Rebel Root, REBELROOT business, RebelRoot products, MOC Office, Omni Browser, MOCNovel, RootLock, privacy software, rebelroot.xyz, Paras Agarwal RebelRoot"
    >
      <Head>
        <link rel="canonical" href="https://www.rebelroot.xyz/about" />
        {/* Organization + Person schema for Google entity recognition */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.rebelroot.xyz/#organization",
                  "name": "REBELROOT",
                  "alternateName": ["RebelRoot", "Rebel Root", "RebelRoot Collective"],
                  "url": "https://www.rebelroot.xyz",
                  "logo": "https://www.rebelroot.xyz/rebelroot-logo.png",
                  "foundingDate": "2023",
                  "email": "support@rebelroot.xyz",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Garh Rd",
                    "addressLocality": "Meerut",
                    "postalCode": "250104",
                    "addressRegion": "UP",
                    "addressCountry": "IN"
                  },
                  "description": "An independent software business and developer-led collective building secure, privacy-first digital tools including MOC Office, Omni Browser, MOCNovel, CampCart, Openved, and RootLock.",
                  "sameAs": [
                    "https://github.com/REBEL-ROOT",
                    "https://github.com/rebelroot",
                    "https://www.linkedin.com/company/rebelroot/"
                  ]
                },
                {
                  "@type": "Person",
                  "name": "Paras Agarwal",
                  "jobTitle": "Founder & Lead Developer",
                  "worksFor": { "@id": "https://www.rebelroot.xyz/#organization" },
                  "url": "https://www.rebelroot.xyz/about",
                  "sameAs": [
                    "https://github.com/ParasxAgarwal",
                    "https://www.linkedin.com/company/rebelroot/"
                  ]
                },
                {
                  "@type": "WebPage",
                  "@id": "https://www.rebelroot.xyz/about",
                  "url": "https://www.rebelroot.xyz/about",
                  "name": "About RebelRoot",
                  "description": "Learn about the RebelRoot collective, our privacy-first mindset, and the founder building the next generation of software.",
                  "publisher": { "@id": "https://www.rebelroot.xyz/#organization" },
                  "breadcrumb": {
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.rebelroot.xyz" },
                      { "@type": "ListItem", "position": 2, "name": "About", "item": "https://www.rebelroot.xyz/about" }
                    ]
                  }
                }
              ]
            })
          }}
        />
      </Head>
      <AboutWrapper>
        {/* Mission / Mindset Section */}
        <Section>
          <Container>
            <CustomOverTitle>Our Mindset &amp; Philosophy</CustomOverTitle>
            <CustomSectionTitle>Empowering Digital Sovereignty</CustomSectionTitle>
            <ContentText>
              <strong>REBELROOT</strong> is an independent software business and developer-led collective born out of a simple conviction: <strong>your data belongs to you</strong>.
              Based in Meerut, India, we build privacy-first, offline-capable tools—led by our flagship Google Play productivity suite <strong>MOC Office</strong> alongside Omni Browser, MOCNovel, CampCart, Openved, and RootLock.
            </ContentText>

            <PhilosophyGrid>
              <PhilosophyCard>
                <CardIcon>🔒</CardIcon>
                <CardTitle>Local-First By Design</CardTitle>
                <p>
                  We build apps that process and store documents directly on your physical device. We host no massive databases or remote document storage for your private files.
                </p>
              </PhilosophyCard>

              <PhilosophyCard>
                <CardIcon>📄</CardIcon>
                <CardTitle>MOC Office &amp; Product Suite</CardTitle>
                <p>
                  <strong>MOC Office</strong> delivers 12+ offline PDF &amp; Office tools on Android with optional{' '}
                  <NextLink href="/pricing" passHref><a>MocOffice Pro</a></NextLink> upgrades on Google Play, alongside Omni Browser, MOCNovel, CampCart, Openved, and RootLock.
                </p>
              </PhilosophyCard>

              <PhilosophyCard>
                <CardIcon>🏢</CardIcon>
                <CardTitle>Official Business Details</CardTitle>
                <p>
                  <strong>Business Name:</strong> REBELROOT<br />
                  <strong>Address:</strong> Garh Rd, Meerut 250104, UP, India<br />
                  <strong>Support:</strong> <a href="mailto:support@rebelroot.xyz">support@rebelroot.xyz</a>
                </p>
              </PhilosophyCard>
            </PhilosophyGrid>

            <ProductSummaryStrip>
              <h3>Our Products</h3>
              <ul>
                <li><NextLink href="/mocoffice" passHref><a>MOC Office</a></NextLink> — Offline Android PDF &amp; Office Suite on Google Play (Free + MocOffice Pro IAP)</li>
                <li><NextLink href="/omnibrowser" passHref><a>Omni Browser</a></NextLink> — Privacy-focused, high-speed browser for Android &amp; Desktop</li>
                <li><NextLink href="/mocnovel" passHref><a>MOCNovel</a></NextLink> — Ad-free reading &amp; publishing ecosystem (Beta)</li>
                <li><NextLink href="/campcart" passHref><a>CampCart</a></NextLink> — Verified student campus exchange marketplace</li>
                <li><NextLink href="/vedastra" passHref><a>Openved (Ved Astra)</a></NextLink> — AI-assisted Vedic astrology and Kundli tools</li>
                <li><NextLink href="/rootlock" passHref><a>RootLock</a></NextLink> — Hardware-hardened per-app privacy locker for Android</li>
              </ul>
            </ProductSummaryStrip>
          </Container>
        </Section>

        {/* Founder Section */}
        <FounderSection>
          <Container>
            <FounderCard>
              <FounderImageWrapper>
                <FounderImage src="https://1i81vatywd5bjk3l.public.blob.vercel-storage.com/PARAS%20AGARWAL" alt="Paras Agarwal" />
              </FounderImageWrapper>
              <FounderInfo>
                <OverTitle>The Founder</OverTitle>
                <FounderName>Paras Agarwal</FounderName>
                <FounderBio>
                  Paras Agarwal founded RebelRoot to establish an ecosystem of digital tools that prioritize the user above all else. 
                  As an open-source advocate and developer, he believes that software should serve its users honestly, transparently, and securely without hiding backdoors or profit-driven analytics trackers. 
                  He coordinates the development of REBELROOT&apos;s product ecosystem, including MOC Office on Google Play, Omni Browser, MOCNovel, and RootLock, pushing for software built on digital sovereignty.
                </FounderBio>
                <ButtonGroup>
                  <Button href="https://github.com/ParasxAgarwal" target="_blank" rel="noopener noreferrer">
                    Follow on GitHub <span>&rarr;</span>
                  </Button>
                </ButtonGroup>
              </FounderInfo>
            </FounderCard>
          </Container>
        </FounderSection>
      </AboutWrapper>
    </Page>
  );
}

const AboutWrapper = styled.div`
  display: flex;
  flex-direction: column;
  color: rgb(var(--text));
  font-size: 1.6rem;

  & > section {
    padding: 8rem 0;
  }
`;

const Section = styled.section`
  background: rgb(var(--background));
`;

const ContentText = styled.p`
  font-size: 2rem;
  line-height: 1.6;
  opacity: 0.85;
  margin-top: 3rem;
  max-width: 80rem;
  margin-bottom: 5rem;
`;

const PhilosophyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
  margin-top: 5rem;

  ${media('<=desktop')} {
    grid-template-columns: 1fr;
  }
`;

const PhilosophyCard = styled.div`
  background: rgb(var(--secondBackground));
  border: 1px solid rgba(var(--text), 0.05);
  border-radius: 1rem;
  padding: 3.5rem;
  box-shadow: var(--shadow-md);
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-5px);
  }

  p {
    font-size: 1.5rem;
    line-height: 1.6;
    opacity: 0.8;
  }
`;

const CardIcon = styled.div`
  font-size: 3.5rem;
  margin-bottom: 2rem;
`;

const CardTitle = styled.h3`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: rgb(var(--primary));
`;

const FounderSection = styled.section`
  background: rgb(var(--secondBackground));
  border-top: 1px solid rgba(var(--text), 0.05);
  border-bottom: 1px solid rgba(var(--text), 0.05);
`;

const FounderCard = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6rem;
  background: rgb(var(--background));
  border: 1px solid rgba(var(--text), 0.05);
  border-radius: 1.5rem;
  padding: 6rem;
  box-shadow: var(--shadow-lg);

  ${media('<=tablet')} {
    flex-direction: column;
    padding: 4rem;
    text-align: center;
  }
`;

const FounderImageWrapper = styled.div`
  flex-shrink: 0;
  width: 15rem;
  height: 15rem;
  background: rgb(var(--secondBackground));
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 2px solid rgba(var(--primary), 0.2);
  box-shadow: var(--shadow-md);
  overflow: hidden;
`;

const FounderImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const FounderInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const FounderName = styled.h3`
  font-size: 3.2rem;
  font-weight: 800;
  margin-top: 1rem;
  margin-bottom: 2rem;
  letter-spacing: -0.02em;
  color: rgb(var(--text));
`;

const FounderBio = styled.p`
  font-size: 1.7rem;
  line-height: 1.7;
  opacity: 0.8;
  margin-bottom: 3rem;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 2rem;
  
  ${media('<=tablet')} {
    justify-content: center;
    flex-wrap: wrap;
  }
`;

const CustomOverTitle = styled(OverTitle)`
  line-height: 1.6;
  margin-bottom: 2rem;

  ${media('<=desktop')} {
    line-height: 1.6;
  }
`;

const CustomSectionTitle = styled(SectionTitle)`
  text-align: left;
  margin-bottom: 3rem;
`;

const ProductSummaryStrip = styled.div`
  margin-top: 4.5rem;
  background: rgb(var(--secondBackground));
  border: 1px solid rgba(var(--text), 0.08);
  border-radius: 1rem;
  padding: 3rem;

  h3 {
    font-size: 2.2rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
  }

  ul {
    list-style: disc;
    padding-left: 2.2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    font-size: 1.55rem;
    line-height: 1.6;
  }

  a {
    color: rgb(var(--primary));
    font-weight: 700;
    text-decoration: underline;
  }
`;
