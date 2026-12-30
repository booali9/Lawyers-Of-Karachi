import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";
import styles from "./article.module.css";

const NCCIA_SLUG = "received-an-nccia-notice-what-it-means-and-what-to-do-next";
const NCCIA_TITLE = "Received an NCCIA Notice? What It Means and What to Do Next";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (slug === NCCIA_SLUG) {
    return {
      title: NCCIA_TITLE,
      alternates: { canonical: `/blog/${NCCIA_SLUG}` },
      description:
        "Received a notice from the National Cyber Crime Investigation Agency (NCCIA)? What a PECA inquiry notice means, what you should never do, your rights, and the steps that protect you. Guidance from the NCCIA lawyers at Shams Law Chamber, Karachi.",
      openGraph: {
        type: "article",
        title: NCCIA_TITLE,
        description:
          "What an NCCIA notice means, what you should never do, your rights during a PECA inquiry, and the steps that protect you. Guidance from the NCCIA lawyers at Shams Law Chamber, Karachi.",
        url: "https://shamslawchamber.com/blog/received-an-nccia-notice-what-it-means-and-what-to-do-next",
        images: [
          {
            url: "https://shamslawchamber.com/images/nccia-investigation.jpg",
            width: 1125,
            height: 750,
            alt: "Cyber crime and NCCIA case investigation, Shams Law Chamber Karachi",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: NCCIA_TITLE,
        images: ["https://shamslawchamber.com/images/nccia-investigation.jpg"],
      },
    };
  }
  return { title: "Legal Article", robots: { index: false, follow: true } };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const isNccia = slug === NCCIA_SLUG;
  const title = isNccia
    ? NCCIA_TITLE
    : slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <>
      <Navbar />
      <main className={styles.articleMain}>

        {/* Article Hero */}
        <section className={styles.articleHero}>
          <Image src="/images/hero_banner.png" alt={title} fill priority className={styles.heroBg} />
          <div className={styles.heroOverlay}></div>
          <div className={`container ${styles.heroInner}`}>
            <Link href="/blog" className={styles.backLink}>
              <ArrowLeft size={16} /> Back to Blog
            </Link>
            <h1>{title}</h1>
            <div className={styles.articleMeta}>
              <span className={styles.metaItem}>
                <Calendar size={16} /> {isNccia ? "December 2026" : "June 2026"}
              </span>
              <span className={styles.metaItem}>
                <User size={16} /> Shams Law Chamber
              </span>
            </div>
          </div>
        </section>

        {/* Article Body */}
        <section className="section">
          <div className={`container ${styles.articleContainer}`}>
            <div className={styles.articleContent}>
              {isNccia ? (
                <>
                  <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                      __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Article",
                        headline: NCCIA_TITLE,
                        description:
                          "What an NCCIA notice means under PECA, what you should never do, your rights during an inquiry, and the steps that protect you.",
                        datePublished: "2026-12-05",
                        author: { "@type": "Organization", name: "Shams Law Chamber" },
                        publisher: { "@type": "Organization", name: "Shams Law Chamber" },
                        mainEntityOfPage:
                          "https://shamslawchamber.com/blog/received-an-nccia-notice-what-it-means-and-what-to-do-next",
                      }),
                    }}
                  />
                  <p className={styles.leadPara}>
                    A notice from the National Cyber Crime Investigation Agency (NCCIA) is usually the first
                    sign that a complaint has been filed against you under the Prevention of Electronic Crimes
                    Act, 2016 (PECA). It is not a conviction, and it is not the end of the matter, but how you
                    respond in the first few days can shape everything that follows.
                  </p>
                  <h2>What is the NCCIA?</h2>
                  <p>
                    The NCCIA is Pakistan&apos;s dedicated cyber crime investigation agency, established in 2025.
                    It took over the work previously handled by the FIA Cyber Crime Wing and investigates
                    offences under PECA, including online defamation, cyber stalking, electronic fraud,
                    unauthorized access and identity theft.
                  </p>
                  <h2>What an NCCIA notice actually means</h2>
                  <p>
                    A notice usually calls you to appear before an inquiry officer, or to submit a written reply
                    to a complaint. An inquiry is the first stage of the process: the agency is gathering facts
                    before deciding whether to register a case. Many matters are closed at this stage when a
                    proper, well-prepared reply is filed, which is exactly why a notice should never be ignored.
                    Failing to appear can lead to coercive steps, including arrest.
                  </p>
                  <h2>What to do when you receive one</h2>
                  <ul>
                    <li>Do not ignore it. Note the date, time and office stated in the notice and treat the deadline as fixed.</li>
                    <li>Do not delete anything. Deleting messages, posts or data after receiving a notice can create fresh liability and seriously damages your defence.</li>
                    <li>Do not give a detailed statement on the spot. You are entitled to legal counsel before you respond.</li>
                    <li>Preserve your side of the record. Save screenshots, messages and documents in their original form, with dates, and do not edit them.</li>
                    <li>Engage a lawyer who practices in PECA matters. A written reply prepared by counsel, filed on time and supported by documents, is the strongest first step.</li>
                    <li>Appear with counsel. If you are called to the NCCIA office, your lawyer can accompany you and ensure the inquiry stays within legal bounds.</li>
                  </ul>
                  <h2>Your rights during an NCCIA inquiry</h2>
                  <ul>
                    <li>You have the right to legal counsel at every stage of the proceedings.</li>
                    <li>Article 13 of the Constitution of Pakistan protects you against being compelled to testify against yourself.</li>
                    <li>Arrest is not automatic. The agency must have lawful grounds, and bail, including pre-arrest bail where arrest is feared, is available in many PECA offences.</li>
                    <li>Your devices and data can only be searched, seized or accessed under the procedures PECA itself prescribes.</li>
                  </ul>
                  <h2>How Shams Law Chamber can help</h2>
                  <p>
                    Shams Law Chamber regularly represents clients in cases investigated by the National Cyber
                    Crime Investigation Agency (NCCIA) under the Prevention of Electronic Crimes Act (PECA),
                    from inquiry and bail to trial. Our cyber crime team prepares written replies to NCCIA
                    notices, represents clients during inquiry, and moves pre-arrest and post-arrest bail
                    applications before the competent courts.
                  </p>
                  <p>
                    If you have received an NCCIA notice, or expect one, speak to us before you respond. Call us
                    on +92 310 3381280, or read more about our{" "}
                    <Link href="/services/cyber-crime">Cyber Crime &amp; NCCIA Matters</Link> practice.
                  </p>
                </>
              ) : (
                <>
                  <p className={styles.leadPara}>
                    This is a placeholder for the full article content. The detailed insights on &quot;{title}&quot; will be published here shortly.
                  </p>
                  <h2>Legal Framework</h2>
                  <p>
                    In Pakistan, the legal landscape surrounding this topic is governed by established statutes and recent Supreme Court precedents. It is crucial to understand the procedural requirements to ensure compliance.
                  </p>
                  <h2>Key Takeaways</h2>
                  <ul>
                    <li>Always consult with a qualified legal professional before taking action.</li>
                    <li>Ensure all documentation is properly attested and filed within statutory deadlines.</li>
                    <li>Stay updated on the latest amendments to the relevant Acts.</li>
                  </ul>
                  <p>
                    For personalized legal advice regarding your specific situation, please contact our chambers to schedule a consultation.
                  </p>
                </>
              )}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
