import type { Metadata } from 'next';
import { Security } from '@/components/Security';
import { en } from '@/i18n/en';

export const metadata: Metadata = {
  title: en.security.metaTitle,
  description: en.security.metaDescription,
  alternates: { canonical: '/security', languages: { en: '/security', fr: '/fr/security' } },
};

export default function SecurityPage() {
  return <Security />;
}
