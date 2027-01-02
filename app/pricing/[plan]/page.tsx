import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { contactEmail, contactWhatsApp } from '../../../lib/site';
import { Navigation } from '../../navigation';
import { InquiryAmount } from '../currency';
import { packages } from '../packages';
import { InquiryForm } from './inquiry-form';
import './inquiry.css';

export const metadata: Metadata = { title: 'Start a project | WiseBuild' };

export default async function InquiryPage({ params }: { params: Promise<{ plan: string }> }) {
  const { plan } = await params;
  const selected = packages.find(({ id }) => id === plan);
  if (!selected && plan !== 'custom') notFound();

  return (
    <div>
      <Navigation onPricing />
      <main className="pricing-inquiry pricing-page-enter">
        <Link className="inquiry-back" href="/pricing"><ArrowLeft size={16} aria-hidden="true" /> Back to pricing</Link>
        <header className="inquiry-intro">
          <h1>Happy New Year!</h1>
          <p>{selected ? <>{selected.name} plan · <InquiryAmount amountInRupees={selected.price} /></> : 'Request a custom quote'}</p>
        </header>
        <InquiryForm key={plan} planName={selected?.name} email={contactEmail} whatsapp={contactWhatsApp} />
        {selected && (
          <div className="inquiry-payment">
            <Link href={`/pricing/${selected.id}/payment`}>Proceed for payment</Link>
          </div>
        )}
      </main>
    </div>
  );
}
