import { SurveyArt } from '../components/art/field';
import { VisitLink } from '../components/plates';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return <section className="wrap section-space grid min-h-[66vh] place-items-center">
    <div className="paper-plate w-full max-w-4xl px-5 py-9 text-center sm:px-11">
      <figure>
        <SurveyArt />
        <figcaption className="eyebrow mt-2 text-primary-ink">PL. 404 · <i>Semita perdita</i></figcaption>
      </figure>
      <h1 className="mt-5 text-[clamp(3.1rem,7vw,7rem)] tracking-[-.055em]">This path isn’t on the plan.</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">Find your way back to the studio or see how our gardens came together.</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
        <SiteLink href="/" className="text-link">Home</SiteLink>
        <SiteLink href="/projects/" className="text-link">Projects</SiteLink>
        <VisitLink />
      </div>
    </div>
  </section>;
}
