import React from 'react';
import { ShieldCheck, Lock, Globe2, Award } from 'lucide-react';
import { CORRIDOR_CITIES } from '../data/taxData.js';

const CREDENTIALS = [
  {
    icon: Award,
    label: 'IRS Enrolled Agents & CPAs',
    detail: 'Circular 230 federal representation',
  },
  {
    icon: Lock,
    label: '256-Bit TLS Encrypted Vault',
    detail: 'Zero-SSN public consultation intake',
  },
  {
    icon: ShieldCheck,
    label: 'Authorized IRS E-File Provider',
    detail: 'Direct FinCEN & state transmission',
  },
  {
    icon: Globe2,
    label: '48+ Bilateral Tax Corridors',
    detail: 'FEIE, FTC & Form 8833 treaty filing',
  },
];

/**
 * Architectural Trust Strip with clean hairlines and subtle GSAP data-speed parallax.
 */
export function TrustStripSection() {
  return (
    <section
      aria-label="Credentials and global filing corridors"
      className="border-b border-border-hairline bg-white py-10"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div
          data-speed="0.96"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {CREDENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-start gap-3.5 border-t border-border-hairline pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5 first:border-l-0 first:pl-0"
              >
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-red" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-navy">{item.label}</p>
                  <p className="mt-0.5 text-xs text-slate-muted">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border-hairline pt-5 text-xs text-slate-muted">
          <span className="font-semibold tracking-[0.16em] uppercase text-navy">
            Active Advisory Corridors
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            {CORRIDOR_CITIES.map((city) => (
              <span key={city} className="font-medium text-navy/80">
                {city}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
