import { isAuthenticated } from '@/lib/auth';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProgressIndicator } from '@/components/ProgressIndicator';
import { LandingContent } from './LandingContent';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const authenticated = await isAuthenticated();

  return (
    <>
      <Header isAuthenticated={authenticated} />
      <ProgressIndicator />
      <main>
        <LandingContent isAuthenticated={authenticated} />
      </main>
      <Footer />
    </>
  );
}
