import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import StyleGuide from '@/components/StyleGuide';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Style Guide | Sovrano Kitchen',
  robots: { index: false, follow: false },
};

export default async function StyleGuidePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  if (process.env.NODE_ENV === 'production') {
    notFound();
  }

  const { lang } = await params;
  return <StyleGuide lang={lang} />;
}
