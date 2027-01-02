'use client';

import { useState } from 'react';
import { ArrowUpRight, Smartphone, Wallet } from 'lucide-react';

type Method = 'upi' | 'paypal';
const methods = [
  { id: 'upi', label: 'UPI', Icon: Smartphone, details: 'Pay with a UPI app. The payment provider will guide you to enter your UPI ID or scan a QR code and approve the payment.' },
  { id: 'paypal', label: 'PayPal', Icon: Wallet, details: 'Pay using your PayPal account. You’ll sign in and review your payment on PayPal’s checkout page.' },
] as const;

export function PaymentMethods({ urls }: { urls: Partial<Record<Method, string>> }) {
  const [selected, setSelected] = useState<Method>('upi');
  const url = urls[selected];
  const method = methods.find((item) => item.id === selected)!;
  return (
    <div className="payment-methods">
      <fieldset>
        <legend>Choose a payment method</legend>
        <div className="payment-method-grid">
          {methods.map(({ id, label, Icon }) => (
            <label className="payment-method" key={id}>
              <input type="radio" name="payment-method" value={id} checked={selected === id} onChange={() => setSelected(id)} />
              <Icon size={22} aria-hidden="true" />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="payment-method-details" aria-live="polite">
        <h3>{method.label} payment</h3>
        <p>{method.details}</p>
      </div>
      {url ? (
        <a className="payment-button" href={url}>Continue with {method.label} <ArrowUpRight size={18} aria-hidden="true" /></a>
      ) : (
        <p className="payment-method-status" role="status">{method.label} payments are being set up.</p>
      )}
    </div>
  );
}
