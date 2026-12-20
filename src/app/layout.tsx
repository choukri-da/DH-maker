import type { Metadata } from 'next';
import './globals.css';
import { StoreHydration } from '@/components/StoreHydration';

export const metadata: Metadata = {
  title: 'D.H-maker | Accessoires et équipements',
  description: 'Découvrez des accessoires et équipements pratiques pour la maison, la voiture, le jardin et le quotidien.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body suppressHydrationWarning className="min-h-screen bg-[#f7f7f5] text-zinc-900 antialiased">
        <StoreHydration />
        {children}
      </body>
    </html>
  );
}
