'use client';

// The "change your mind" link in the privacy policy.
//
// Renders nothing when no pixel is configured — there would be no decision
// to undo.

import { adsPixelId, clearConsent } from '@/lib/consent';

export default function ConsentResetLink() {
  if (!adsPixelId()) return null;

  return (
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        clearConsent();
        // A reload is what actually stops a pixel already running in this
        // page; clearing the answer alone only decides what happens next.
        window.location.reload();
      }}
      className="text-[#FF6B00] hover:underline"
    >
      Change or withdraw your advertising consent
    </a>
  );
}
