import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { contactWhatsApp } from '../../../../lib/site';
import { Navigation } from '../../../navigation';
import { packages } from '../../packages';
import '../inquiry.css';
import { PaymentMethods } from './payment-methods';
import './payment.css';

export const metadata: Metadata = { title: 'Plan payment | WiseBuild' };

export default async function PaymentPage({ params }: { params: Promise<{ plan: string }> }) {
  const { plan } = await params;
  const selected = packages.find(({ id }) => id === plan);
  if (!selected) notFound();
  const paymentUrls: Record<string, string | undefined> = {
    starter: process.env.STARTER_PAYMENT_URL,
    business: process.env.BUSINESS_PAYMENT_URL,
    'e-commerce': process.env.ECOMMERCE_PAYMENT_URL,
  };
  const paymentUrl = paymentUrls[selected.id];
  const methodUrls: Record<string, { upi?: string; paypal?: string }> = {
    starter: { upi: process.env.STARTER_UPI_PAYMENT_URL, paypal: process.env.STARTER_PAYPAL_PAYMENT_URL },
    business: { upi: process.env.BUSINESS_UPI_PAYMENT_URL, paypal: process.env.BUSINESS_PAYPAL_PAYMENT_URL },
    'e-commerce': { upi: process.env.ECOMMERCE_UPI_PAYMENT_URL, paypal: process.env.ECOMMERCE_PAYPAL_PAYMENT_URL },
  };
  const message = encodeURIComponent(`Hi WiseBuild, I would like to arrange payment for the ${selected.name} plan.`);

  return (
    <>
      <Navigation onPricing />
      <main className="pricing-inquiry pricing-page-enter">
        <Link className="inquiry-back" href={`/pricing/${selected.id}`}><ArrowLeft size={16} aria-hidden="true" /> Back to your plan</Link>
        <header className="inquiry-intro">
          <h1>Payment<span className="payment-period">.</span></h1>
          <p>{selected.name} plan</p>
        </header>
        <section className="payment-summary" aria-labelledby="payment-summary-title">
          <div className="payment-heading">
            <div><p className="label">YOUR PLAN</p><h2 id="payment-summary-title">{selected.name}</h2></div>
            <span>ONE-TIME BUILD</span>
          </div>
          <div className="payment-total"><span>Build cost</span><strong>₹{selected.price.toLocaleString('en-IN')}</strong></div>
          <p className="payment-maintenance">Includes {selected.maintenanceDays} days of free maintenance. After that, maintenance is ₹{selected.maintenance.toLocaleString('en-IN')}/month.</p>
          <PaymentMethods urls={methodUrls[selected.id]} />
          {paymentUrl ? (
            <a className="payment-button" href={paymentUrl}>Continue to payment <ArrowUpRight size={18} aria-hidden="true" /></a>
          ) : (
            <div className="payment-unavailable">
              <p>Online payment is being set up. Contact us to arrange payment for your project.</p>
              <a className="payment-button" href={`https://wa.me/${contactWhatsApp}?text=${message}`} target="_blank" rel="noopener noreferrer">Contact us on WhatsApp <ArrowUpRight size={18} aria-hidden="true" /></a>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
