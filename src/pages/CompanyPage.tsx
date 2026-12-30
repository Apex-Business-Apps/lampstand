import { LegalLayout } from '@/components/legal/LegalLayout';

export default function CompanyPage() {
  return (
    <LegalLayout title="Contact, Legal, and Company">
      <p>Owner: APEX Business Systems Ltd.</p>
      <p>Product: TheLampStand.</p>
      <p>
        Licensing: the source code is open under the GNU Affero General Public License, version 3. The
        name, logo, artwork, and written reflections are not part of that license. All rights in them are
        reserved. Read it on{' '}
        <a href="https://github.com/Apex-Business-Apps/lampstand/blob/main/NOTICE.md" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">GitHub</a>.
      </p>
      <p>Formal notices and support requests should be sent through the official APEX Business Systems Ltd. contact channels made available for TheLampStand users.</p>
    </LegalLayout>
  );
}
