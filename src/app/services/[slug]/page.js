import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Phone, Mail, MessageCircle, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import styles from "./service.module.css";
import { servicesData } from "./servicesData";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = servicesData[slug];
  if (!service) return { title: "Service Not Found" };

  const ogImage =
    slug === "cyber-crime"
      ? {
          url: "https://shamslawchamber.com/images/nccia-investigation.jpg",
          width: 1125,
          height: 750,
          alt: "Cyber crime and NCCIA case investigation, Shams Law Chamber Karachi",
        }
      : {
          url: "https://shamslawchamber.com/images/team/shamsuddin-rajper.jpg",
          width: 1696,
          height: 1472,
          alt: "Shamsuddin Rajper, Founder of Shams Law Chamber",
        };

  return {
    title: slug === "cyber-crime" ? service.title : `${service.title} Lawyers in Karachi`,
    description: `${service.desc} Shams Law Chamber advocates in Karachi, Hyderabad and Sukkur. Call or WhatsApp +92 310 3381280.`,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      type: "website",
      url: `https://shamslawchamber.com/services/${slug}`,
      siteName: "Shams Law Chamber",
      locale: "en_PK",
      title: `${service.title} | Shams Law Chamber`,
      description: service.desc,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Shams Law Chamber`,
      description: service.desc,
      images: [ogImage.url],
    },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className={styles.serviceMain}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "LegalService",
                  name: `${service.title} - Shams Law Chamber`,
                  description: service.desc,
                  url: `https://shamslawchamber.com/services/${slug}`,
                  provider: { "@id": "https://shamslawchamber.com/#firm" },
                  areaServed: ["Karachi", "Hyderabad", "Sukkur", "Sindh", "Pakistan"],
                  telephone: "+92 310 3381280",
                },
                {
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://shamslawchamber.com" },
                    { "@type": "ListItem", position: 2, name: "Legal Services", item: "https://shamslawchamber.com/services" },
                    { "@type": "ListItem", position: 3, name: service.title, item: `https://shamslawchamber.com/services/${slug}` },
                  ],
                },
              ],
            }),
          }}
        />
        {service.faqs && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: service.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.q,
                  acceptedAnswer: { "@type": "Answer", text: faq.a },
                })),
              }),
            }}
          />
        )}
        {/* ─── HERO ─── */}
        <section className={styles.serviceHero}>
          <Image
            src={service.image || '/images/hero_banner.png'}
            alt={service.title}
            fill
            priority
            className={styles.heroBgImg}
          />
          <div className={styles.heroOverlay} />
          <div className={`container ${styles.heroInner}`}>
            <p className={styles.heroEyebrow}><span className={styles.eyebrowLine} />{service.shortTitle}</p>
            <h1 className={styles.heroTitle}>{service.title}</h1>
            <p className={styles.heroDesc}>{service.desc}</p>
            <div className={styles.heroActions}>
              <Link href="/book-consultation" className={styles.heroCta}>
                Get Free Consultation
              </Link>
              <a href="tel:+923103381280" className={styles.heroPhone}>
                <Phone size={18} /> +92 310 3381280
              </a>
            </div>
          </div>
        </section>

        {/* ─── OVERVIEW ─── */}
        <section className={styles.overviewSection}>
          <div className="container">
            <div className={styles.overviewGrid}>
              <div className={styles.overviewContent}>
                <p className={styles.eyebrowDark}><span className={styles.eyebrowLineDark} />Overview</p>
                <h2>Expert Representation in {service.shortTitle}</h2>
                <p className={styles.overviewText}>{service.overview}</p>
                {service.guide && (
                  <Link href={service.guide.href} className={styles.sidebarCta}>
                    {service.guide.label} <ArrowRight size={14} />
                  </Link>
                )}
              </div>
              <div className={styles.overviewSidebar}>
                <div className={styles.sidebarCard}>
                  <h3>Need Immediate Assistance?</h3>
                  <p>Our legal team is available for urgent consultations regarding your matter.</p>
                  <a href="tel:+923103381280" className={styles.sidebarPhone}>
                    <Phone size={16} /> +92 310 3381280
                  </a>
                  <Link href="/book-consultation" className={styles.sidebarCta}>
                    Schedule Meeting <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SERVICES OFFERED ─── */}
        <section className={styles.servicesSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <p className={styles.eyebrowDark}><span className={styles.eyebrowLineDark} />What We Handle</p>
              <h2>Specific Areas of Expertise</h2>
            </div>
            <div className={styles.servicesGrid}>
              {service.services.map((item, index) => (
                <div key={index} className={styles.serviceItem}>
                  <div className={styles.serviceNumber}>{String(index + 1).padStart(2, '0')}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── WHY CHOOSE US & PROCESS ─── */}
        <section className={styles.splitSection}>
          <div className="container">
            <div className={styles.splitGrid}>
              {/* Why Choose Us */}
              <div className={styles.whyCol}>
                <p className={styles.eyebrowDark}><span className={styles.eyebrowLineDark} />Why Us</p>
                <h2>Why Choose Shams Law Chamber</h2>
                <div className={styles.whyList}>
                  {service.whyChoose.map((reason, index) => (
                    <div key={index} className={styles.whyItem}>
                      <CheckCircle2 size={24} className={styles.whyIcon} />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process */}
              <div className={styles.processCol}>
                <div className={styles.processCard}>
                  <h2>Our Approach to Your Case</h2>
                  <div className={styles.processList}>
                    {service.process.map((step, index) => (
                      <div key={index} className={styles.processStep}>
                        <div className={styles.stepNum}>{index + 1}</div>
                        <div>
                          <h4>{step.step}</h4>
                          <p>{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── FAQS ─── */}
        <section className={styles.faqSection}>
          <div className="container">
            <div className={styles.sectionHeaderCenter}>
              <p className={styles.eyebrowDarkCenter}><span className={styles.eyebrowLineDark} />FAQ</p>
              <h2>Frequently Asked Questions</h2>
            </div>
            <div className={styles.faqsContainer}>
              {service.faqs.map((faq, index) => (
                <div key={index} className={styles.faqItem}>
                  <div className={styles.faqHeader}>
                    <ChevronRight size={20} className={styles.faqIcon} />
                    <h3>{faq.q}</h3>
                  </div>
                  <p className={styles.faqAnswer}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className={styles.ctaSection}>
          <div className="container">
            <div className={styles.ctaInner}>
              <div>
                <h2 className={styles.ctaTitle}>Ready to Discuss Your Case?</h2>
                <p className={styles.ctaDesc}>
                  Don't face legal challenges alone. Our experienced {service.shortTitle.toLowerCase()} attorneys are ready to help.
                </p>
                <div className={styles.ctaContactLine}>
                  <a href="tel:+923103381280"><Phone size={14} /> +92 310 3381280</a>
                  <span className={styles.ctaDot}>•</span>
                  <a href="mailto:AdvJahangirshams@gmail.com"><Mail size={14} /> AdvJahangirshams@gmail.com</a>
                  <span className={styles.ctaDot}>•</span>
                  <a href="https://wa.me/923103381280" target="_blank" rel="noreferrer"><MessageCircle size={14} /> WhatsApp</a>
                </div>
              </div>
              <div className={styles.ctaActions}>
                <Link href="/book-consultation" className={styles.ctaPrimary}>Schedule Consultation</Link>
                <Link href="/practice-areas" className={styles.ctaSecondary}>View All Services</Link>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
