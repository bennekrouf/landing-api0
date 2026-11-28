import type { Metadata } from 'next';
import { Security } from '@/components/Security';
import { fr } from '@/i18n/fr';

export const metadata: Metadata = {
  title: fr.security.metaTitle,
  description: fr.security.metaDescription,
  alternates: { canonical: '/fr/security', languages: { en: '/security', fr: '/fr/security' } },
};

export default function SecurityPageFr() {
  return <Security lang="fr" />;
}
