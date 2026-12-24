import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

// Temporarily hidden — original components remain in views/PricingPage/.
export default function PricingPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/');
  }, [router]);

  return (
    <Head>
      <meta name="robots" content="noindex, nofollow" />
    </Head>
  );
}
