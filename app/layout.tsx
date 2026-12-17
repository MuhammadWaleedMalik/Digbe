import type { Metadata } from 'next';
import { SiteAnnouncement } from './account';
import './domain.css';
export const metadata: Metadata = {title: "aidcevvpp", icons: {icon: "/aidcevvpp.png"}};
export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body><SiteAnnouncement />{children}</body></html>;
}
