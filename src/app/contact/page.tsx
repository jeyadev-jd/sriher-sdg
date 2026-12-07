import type { Metadata } from "next";
import { pageMeta, pageLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = pageMeta({
  path: "/contact",
  title: "Contact SRIHER",
  description: "Contact Sri Ramachandra Institute of Higher Education and Research (SRIHER), Porur, Chennai: address, phone, email and directions, and SDG report enquiries.",
  image: "/img/photos/campus-aerial.webp",
  keywords: ["contact SRIHER", "SRIHER address", "Sri Ramachandra Porur Chennai", "SDG enquiries"],
});

const MAP = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1943.4796441316155!2d80.13979959906605!3d13.03826342472956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5261a82b9eec0f%3A0x903bf11062ec27f5!2sSri%20Ramachandra%20Institute%20of%20Higher%20Education%20and%20Research!5e0!3m2!1sen!2sin!4v1712643212335!5m2!1sen!2sin";
const DIRECTIONS = "https://www.google.com/maps/dir/?api=1&destination=Sri+Ramachandra+Institute+of+Higher+Education+and+Research,+Porur,+Chennai";

const cards = [
  {
    icon: "M12 22s-7-6.2-7-12a7 7 0 1114 0c0 5.8-7 12-7 12zm0-9a3 3 0 100-6 3 3 0 000 6z",
    t: "Address",
    body: (
      <address>
        Sri Ramachandra Institute of Higher Education and Research (SRIHER)<br />
        Deemed University<br />
        No. 1 Ramachandra Nagar, Porur<br />
        Chennai – 600 116, Tamil Nadu, India
      </address>
    ),
    cta: { href: DIRECTIONS, label: "Get directions" },
  },
  {
    icon: "M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z",
    t: "Phone",
    body: <p><a href="tel:+914424768027">044-2476 8027</a><br /><a href="tel:+914424768031">044-2476 8031</a> – <a href="tel:+914424768033">33</a></p>,
    cta: { href: "tel:+914424768027", label: "Call SRIHER" },
  },
  {
    icon: "M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm18 2l-10 7L2 6",
    t: "Email",
    body: <p><a href="mailto:registrar@sriramachandra.edu.in">registrar@sriramachandra.edu.in</a><br /><a href="mailto:vc@sriramachandra.edu.in">vc@sriramachandra.edu.in</a></p>,
    cta: { href: "mailto:registrar@sriramachandra.edu.in?subject=SDG%20report%20enquiry", label: "Email about the SDG report" },
  },
];

export default function Contact() {
  return (
    <>
      <JsonLd data={pageLd({ path: "/contact", type: "ContactPage", name: "Contact SRIHER", description: "Address, phone, email and directions for SRIHER, Chennai." })} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollegeOrUniversity",
        name: "Sri Ramachandra Institute of Higher Education and Research", alternateName: "SRIHER", url: "https://sriramachandra.edu",
        telephone: "+91-44-24768027", email: "registrar@sriramachandra.edu.in",
        address: { "@type": "PostalAddress", streetAddress: "No. 1 Ramachandra Nagar, Porur", addressLocality: "Chennai", postalCode: "600116", addressRegion: "Tamil Nadu", addressCountry: "IN" },
        geo: { "@type": "GeoCoordinates", latitude: 13.0383, longitude: 80.1398 },
      }} />
      <PageHero eyebrow="Contact" title={<>Get in <span style={{ color: "var(--sun)" }}>touch.</span></>} lead="Questions about SRIHER's SDG work, the evidence or the Impact Report? Reach the university here, or visit the campus in Porur, Chennai." img="/img/photos/campus-aerial.webp" crumb={false} />

      <section className="section ct-sec">
        <div className="wrap ct-box">
          <div className="ct-info">
            <span className="eyebrow light">Reach SRIHER</span>
            <h2 className="ct-h">We would like to hear from you.</h2>
            <p className="ct-sub">For SDG report and evidence enquiries, write to the Registrar. For admissions and other queries, see the main SRIHER contact page.</p>
            <ul className="ct-list">
              {cards.map((c) => (
                <li key={c.t}>
                  <span className="ct-ic" aria-hidden>
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={c.icon} /></svg>
                  </span>
                  <div>
                    <h3>{c.t}</h3>
                    {c.body}
                    <a className="ct-cta" href={c.cta.href} {...(c.cta.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{c.cta.label} <span aria-hidden>→</span></a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="ct-map">
            <iframe src={MAP} title="Map showing Sri Ramachandra Institute of Higher Education and Research, Porur, Chennai" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <a className="ct-map-btn" href={DIRECTIONS} target="_blank" rel="noopener noreferrer">Open in Google Maps <span aria-hidden>↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
