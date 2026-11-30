import { enquiries, publicEmail, publicPhone, serviceTowns } from '../../content/business';
import { hours } from '../../content/hours';
import { SurveyArt } from '../../components/art/field';
import { CopyEmail } from '../../components/copy-email';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { EmailLink, HoursLedger, PhoneLink, StudioAddress, Towns } from '../../components/studio';
import { pageMetadata } from '../../lib/metadata';
import { site } from '../../lib/site';

export const metadata = pageMetadata('/contact/', enquiries.introduction, 'Contact');

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  return <>
    <PageHead art={<SurveyArt className="survey-art relative mt-7" />}>
      <PageHead.Edition>PL. V · <i>Ad Locum</i></PageHead.Edition>
      <PageHead.Title>{enquiries.title}</PageHead.Title>
      <PageHead.Introduction>{enquiries.introduction}</PageHead.Introduction>
    </PageHead>
    <div className="wrap section-space grid items-start gap-10 lg:grid-cols-[1.14fr_1fr] xl:gap-18">
      <section aria-labelledby="next-steps">
        <h2 className="section-title mb-5" id="next-steps">What happens next</h2>
        <ol className="contact-steps mb-6">
          <li>Send us a note about the yard or ask a question about work already underway.</li>
          <li>We reply within two working days and suggest a time to walk the property.</li>
          <li>A visit is only arranged once we’ve agreed a time with you.</li>
        </ol>
        <div className="paper-plate px-5 py-7 sm:px-9">
          <h3 className="text-3xl">{hosted ? 'Send an enquiry' : 'Write to the studio'}</h3>
          <div className="mt-4">
            {hosted ? <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={publicEmail} />
              : <><p className="mb-2 text-muted">Email us with a few details about your yard.</p><EmailLink /></>}
          </div>
        </div>
      </section>
      <aside aria-label="Field notes and studio information">
        <div className="paper-plate px-5 py-6 sm:px-8">
          <h2 className="text-3xl">Field notes to include</h2>
          <ol className="field-notes mt-4 list-decimal pl-5">
            {enquiries.usefulToInclude.map(tip => <li key={tip} className="pl-1">{tip}</li>)}
          </ol>
        </div>
        <div className="mt-8 border-l border-line pl-5 sm:pl-8">
          <h2 className="text-4xl">Studio &amp; stone yard</h2>
          <p className="mt-3"><EmailLink /></p>
          {publicPhone && <p className="mt-1"><PhoneLink /></p>}
          <div className="my-3 flex flex-wrap items-center gap-2"><CopyEmail email={publicEmail} /></div>
          <StudioAddress />
          {hours.length > 0 && <>
            <h3 className="mt-6 text-2xl">Office hours</h3>
            <HoursLedger />
          </>}
          {serviceTowns.length > 0 && <>
            <div className="drip-rule mt-6" aria-hidden="true" />
            <h3 className="mb-3 mt-5 text-2xl">Service area</h3>
            <Towns />
          </>}
        </div>
      </aside>
    </div>
  </>;
}
