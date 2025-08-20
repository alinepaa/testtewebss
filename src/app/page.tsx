
import { GatePage } from '@/components/gate-page';
import { LandingPage } from '@/components/landing-page';

export default function Home() {
  // This will be the main entry point for new users from ads
  const showGatePage = true; 

  if (showGatePage) {
    return <GatePage />;
  }
  
  // This can be the page for returning users or organic traffic
  return <LandingPage />;
}
