import { ReactNode } from 'react';
import { LandingPageData } from '@/types/template';

interface ServiceAreaLayoutProps {
  children: ReactNode;
  landingPageData: LandingPageData;
}

export default function ServiceAreaLayout({ children, landingPageData }: ServiceAreaLayoutProps) {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
}
