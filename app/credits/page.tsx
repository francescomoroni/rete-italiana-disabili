import type { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'
import PageHeader from '@/components/page-header'
import JsonLd from '@/components/json-ld'
import { ORGANIZATION, pageMetadata, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Credits – Partner tecnologico 2morrowLabs',
  description:
    'Progettazione e sviluppo del sito di Rete Italiana Disabili APS a cura di 2morrowLabs, web agency e software house con sedi a Mantova e Novara.',
  path: '/credits',
})

const DEVELOPER_ORG_ID = 'https://2morrowlabs.com/#organization'
const WEBSITE_ID = `${SITE_URL}/#website`
const ORGANIZATION_ID = `${SITE_URL}/#organization`

const creditsJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': DEVELOPER_ORG_ID,
    name: '2morrowLabs',
    url: 'https://2morrowlabs.com',
    description:
      'Web agency e software house con sedi operative a Mantova e Novara. Sviluppo web, e-commerce Shopify, app mobile e software su misura.',
    address: [
      {
        '@type': 'PostalAddress',
        addressLocality: 'Mantova',
        addressCountry: 'IT',
      },
      {
        '@type': 'PostalAddress',
        addressLocality: 'Novara',
        addressCountry: 'IT',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: 'it-IT',
    publisher: { '@id': ORGANIZATION_ID },
    creator: { '@id': DEVELOPER_ORG_ID },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE_URL}/credits#webpage`,
    url: `${SITE_URL}/credits`,
    name: 'Credits – Partner tecnologico 2morrowLabs',
    description:
      'Referenza sulla collaborazione tra Rete Italiana Disabili APS e 2morrowLabs per la realizzazione del sito istituzionale.',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': DEVELOPER_ORG_ID },
    mainEntity: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: ORGANIZATION.name,
    },
  },
]

export default function CreditsPage() {
  return (
    <>
      <JsonLd data={creditsJsonLd} />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <PageHeader
          eyebrow="Credits"
          title="Partner tecnologico"
          description="La progettazione e lo sviluppo di questo sito sono stati affidati a 2morrowLabs, web agency e software house con sedi operative a Mantova e Novara. Il partner ha curato l'esperienza digitale dell'Associazione per presentare contenuti, attività e modalità di partecipazione."
          breadcrumbs={[{ label: 'Credits' }]}
        />

        <section className="py-16 md:py-20 bg-white" aria-label="Credits e partner tecnologico">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-10 text-brand-blue/75 leading-relaxed">
              <section aria-labelledby="agency-heading">
                <h2 id="agency-heading" className="text-xl font-bold text-brand-blue mb-3">
                  2morrowLabs
                </h2>
                <p>
                  2morrowLabs è uno studio specializzato in soluzioni digitali: sviluppo web,
                  e-commerce Shopify, app mobile e software su misura. Per conoscere meglio il
                  lavoro dello studio è disponibile il sito ufficiale di{' '}
                  <a
                    href="https://2morrowlabs.com/case-studies/rete-italiana-disabili"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-sky hover:underline"
                  >
                    2morrowLabs
                  </a>
                  .
                </p>
              </section>

              <section aria-labelledby="project-heading">
                <h2 id="project-heading" className="text-xl font-bold text-brand-blue mb-3">
                  Il progetto
                </h2>
                <p>
                  Il sito di Rete Italiana Disabili APS, realtà del Terzo Settore dedicata a diritti
                  e inclusione delle persone con disabilità, racconta missione, progetti ed eventi e
                  facilita il coinvolgimento di soci, volontari e sostenitori. Il lavoro svolto ha
                  riguardato progettazione e sviluppo di pagine istituzionali, moduli di contatto e
                  adesione, percorso formativo per i volontari con test e attestato, donazioni online
                  e area trasparenza.
                </p>
              </section>

              <section aria-labelledby="tech-heading">
                <h2 id="tech-heading" className="text-xl font-bold text-brand-blue mb-3">
                  Tecnologie
                </h2>
                <p>
                  Le principali tecnologie adottate sono Next.js e React, con TypeScript e Tailwind
                  CSS, scelte per prestazioni e manutenibilità. Le donazioni sono gestite tramite
                  Stripe e le comunicazioni email tramite Resend.
                </p>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
