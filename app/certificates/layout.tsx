import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Certificates & Credentials | Kevin Eka Pratama',
  description:
    'Verified technical certificates, course completions, and professional credentials of Kevin Eka Pratama (Backend, Fullstack, Go, Java, React, SQL & Cloud).',
  openGraph: {
    title: 'Certificates & Credentials — Kevin Eka Pratama',
    description:
      'Explore verified certifications and credentials across Backend, Frontend, Database, and Cloud engineering.',
    type: 'website',
    locale: 'id_ID',
  },
};

export default function CertificatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
