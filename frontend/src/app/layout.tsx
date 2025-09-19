import { DefectsProvider } from '@/context/DefectsContext';
import '../styles/globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><DefectsProvider>{children}</DefectsProvider></body></html>;
}