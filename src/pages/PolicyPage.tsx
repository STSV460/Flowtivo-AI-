import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { email } from '../data/content';

type PolicyKey = 'terms' | 'refund-policy' | 'pricing-policy' | 'privacy-policy' | 'contact';
const titles: Record<PolicyKey, string> = {
  terms: 'Terms & Conditions',
  'refund-policy': 'Refund & Cancellation Policy',
  'pricing-policy': 'Pricing & Service Policy',
  'privacy-policy': 'Privacy Policy',
  contact: 'Contact Us',
};

function LegalIdentity() {
  return <div className="policy-identity"><p><strong>Business:</strong> Flowtivo AI (Sole Proprietorship)</p><p><strong>Legal owner and contracting party:</strong> SRISAILAPU VENKATA LAKSHMI, trading as Flowtivo AI</p><p><strong>Authorized operational representative:</strong> PVS Hariharan S (marketing, sales, and technical implementation). Final commercial commitments, refunds, discounts, and scope changes require written Owner approval or a signed SLA/SOW.</p><p><strong>Operating mode:</strong> Remote-only, operating from Bhimavaram, West Godavari District, Andhra Pradesh, India</p><p><strong>Official email:</strong> <a href={`mailto:${email}`}>{email}</a></p><p><strong>Effective date:</strong> December 30, 2026</p></div>;
}

function Terms() {
  return <>
    <LegalIdentity />
    <h2>Engagement and scope</h2><p>Services are delivered remotely via Google Meet and digital tools. Each project is governed by its approved business requirements document (BRD), statement of work (SOW), and applicable invoice. The contracting party is SRISAILAPU VENKATA LAKSHMI, trading as Flowtivo AI.</p>
    <h2>BRD corrections and additional features</h2><p>Pre-delivery BRD corrections are included without extra charge. Additional features outside the approved BRD require a separate approved BRD and <strong>100% cleared advance payment</strong> before development begins.</p>
    <h2>New custom project billing</h2><p><strong>40% advance</strong> is due before development starts. The remaining <strong>60%</strong> is due after final demo approval and before production deployment, via the official invoice checkout link.</p>
    <h2>Post-warranty paid repairs</h2><p>Flowtivo AI will investigate and resolve an agreed repair first. <strong>100% of the agreed repair fee</strong> must clear before the repair is deployed to production.</p>
    <h2>Infrastructure costs</h2><p>Initial required n8n, hosting, API, and subscription costs are itemized separately and invoiced before the build, then set up in client-owned accounts. Ongoing renewals for one-time custom projects are managed by the client (via AutoPay where supported).</p>
    <h2>Post-delivery warranty</h2><p>The warranty lasts <strong>3 months</strong> from final handover and covers up to <strong>3 eligible claims</strong>: development bugs, approved BRD failures, or agency security configuration mistakes. The same root cause counts as 1 claim. Failed fixes for previously covered defects do not consume an extra claim. Unauthorized client modifications, expired subscriptions, and new features are excluded. Unused claims expire after 3 months.</p>
    <h2>AI and third-party service limits</h2><p>AI outputs are probabilistic and can be inaccurate. Clients must maintain human-in-the-loop review. Flowtivo AI does not guarantee revenue, conversion rates, or third-party API uptime.</p>
    <h2>Intellectual property</h2><p>For custom automation projects, after full payment the client owns its business data, credentials, and paid client-specific development. Flowtivo AI retains pre-existing frameworks, templates, and internal tools. For large software or SaaS systems, Flowtivo AI retains software IP; the client owns its business data and receives an active subscription license.</p>
    <h2>Limitation of liability</h2><p>Liability is capped at fees actually paid in the 3 months immediately preceding the claim. Neither party is liable for indirect or consequential damages.</p>
    <h2>Governing law and disputes</h2><p>These terms are governed by the laws of India. The parties will first make a <strong>15-day</strong> good-faith written negotiation before court action or chargebacks. The competent courts in <strong>Bhimavaram, West Godavari District, Andhra Pradesh, India</strong> have exclusive jurisdiction. The full registered billing address is provided on formal client invoices and SLAs.</p>
  </>;
}

function RefundPolicy() {
  return <><LegalIdentity/><h2>How cancellation and refund requests are assessed</h2><p>Requests are reviewed case by case; there is no flat refund percentage. The assessment considers the cancellation reason, completed work, non-recoverable third-party expenses, and the signed SLA.</p><h2>Non-refundable work</h2><p>Completed BRD work, audits, and started additional features (100% advance) are non-refundable.</p><h2>Contact and dispute process</h2><p>Before any bank chargeback or payment dispute, provide written notice to <a href={`mailto:${email}`}>{email}</a> and allow a <strong>14-day written cure period</strong>.</p><h2>Approved refunds</h2><p>Approved refunds are executed solely by <strong>SRISAILAPU VENKATA LAKSHMI</strong> back to the original payment method within <strong>7 to 10 business days</strong>.</p></>;
}

function PricingPolicy() {
  return <><LegalIdentity/><h2>Quotes and starting ranges</h2><p>Custom quoting is based on scope, integrations, and third-party tools. Displayed prices are starting ranges only. Final pricing depends on each client's specific problem, scope, and the third-party AI tools/APIs required. Written quotes and the approved SOW define the actual project price.</p><p>Quotes are issued in INR (₹), USD ($), or the client's local currency where supported. Taxes and conversion fees are stated on invoices.</p><h2>Remote service delivery</h2><p>All consulting, demos, training, and handovers are delivered remotely and digitally. No physical shipping is involved.</p><h2>Engagement terms</h2><p>Payment schedules, included deliverables, third-party expenses, and support terms are specified in the approved BRD, SOW, and invoice. Refer to our <Link to="/terms">Terms &amp; Conditions</Link> and <Link to="/refund-policy">Refund &amp; Cancellation Policy</Link>.</p></>;
}

function PrivacyPolicy() {
  return <><LegalIdentity/><h2>Information we collect</h2><p>Flowtivo AI collects only inquiry, project, and billing data needed to respond to requests, deliver agreed services, and maintain business records.</p><h2>Payments</h2><p>We do not store card numbers, CVVs, or UPI PINs. These payment details are processed by authorized payment gateways.</p><h2>Client data and AI</h2><p>Client data is kept strictly isolated between clients. We do not sell data or use it for unauthorized AI model training.</p><h2>Your requests</h2><p>Contact <a href={`mailto:${email}`}>{email}</a> to request access to, correction of, or deletion of non-mandatory contact data. Mandatory business records may be retained where required for contractual, accounting, or legal purposes.</p></>;
}

function Contact() {
  return <><LegalIdentity/><div className="policy-contact-card"><h2>Get in touch</h2><p><strong>Flowtivo AI (Sole Proprietorship)</strong></p><p>Owner: SRISAILAPU VENKATA LAKSHMI</p><p>Operational Representative: PVS Hariharan S</p><p>Remote-only agency</p><p>Region: Bhimavaram, West Godavari District, Andhra Pradesh, India</p><p><Mail size={16}/><a href={`mailto:${email}`}>{email}</a></p><p><Phone size={16}/><a href="tel:+917981356005">+91 79813 56005</a> / <a href="https://wa.me/917981356005" target="_blank" rel="noreferrer">WhatsApp<ArrowUpRight size={14}/></a></p><p><strong>Website:</strong> <a href="https://flowtivoai.website">https://flowtivoai.website</a></p><p><strong>Working hours:</strong> Mon–Sat, 10:00 AM – 6:00 PM IST</p></div><p>Consultations and service delivery are remote, including via Google Meet.</p></>;
}

export function PolicyPage({ page }: { page: PolicyKey }) {
  const isContact = page === 'contact';
  return <section className="section container policy-page"><span className="eyebrow">{isContact ? 'FLOWTIVO AI · REMOTE SUPPORT' : 'POLICY · EFFECTIVE DECEMBER 30, 2026'}</span><h1>{titles[page]}</h1>{isContact ? <Contact/> : page === 'terms' ? <Terms/> : page === 'refund-policy' ? <RefundPolicy/> : page === 'pricing-policy' ? <PricingPolicy/> : <PrivacyPolicy/>}</section>;
}
