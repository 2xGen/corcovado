import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { notFound } from 'next/navigation';
import { PlannerCallout } from '@/components/chrome';
import { AffiliateNote, TourCollection } from '@/components/experience-card';
import { RelatedLinks } from '@/components/guides';
import { WildlifeGallery } from '@/components/wildlife-gallery';
import { experiencesById, guideExperiences } from '@/lib/catalog';
import { guides } from '@/lib/guides';
import { images } from '@/lib/images';
import { groupDepartureTours } from '@/lib/planner';
import { origin, pageMetadata } from '@/lib/site';

type Props = { params: Promise<{ guide: string[] }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.filter(({ path }) => path !== '/stations/sirena' && path !== '/stations/san-pedrillo' && path !== '/stations/sirena-vs-san-pedrillo' && path !== '/from/drake-bay' && path !== '/from/puerto-jimenez' && path !== '/from/sierpe' && path !== '/from/uvita' && path !== '/permits-and-guides' && path !== '/cano-island').map(({ path }) => ({ guide: path.split('/').filter(Boolean) }));
}

async function findGuide(params: Props['params']) {
  const { guide } = await params;
  const result = guides.find(({ path }) => path === `/${guide.join('/')}`);
  if (!result) notFound();
  return result;
}

export async function generateMetadata({ params }: Props) {
  const guide = await findGuide(params);
  return pageMetadata(guide.title, guide.summary, guide.path);
}

export default async function GuidePage({ params }: Props) {
  const guide = await findGuide(params);
  const image = images[guide.image];
  const parent = guide.path.startsWith('/from/') ? { label: 'Departures', href: '/from' } : guide.path.startsWith('/stations/') ? { label: 'Ranger stations', href: '/stations' } : null;
  const options = guideExperiences(guide.slug);
  const departure = parent?.href === '/from' && !guide.tours?.singleGrid ? groupDepartureTours(options) : null;
  const groups = (guide.tours?.groups?.map(({ title, intro, experienceIds }) => ({
    title,
    intro,
    entries: experiencesById(experienceIds),
  })) ?? (departure && [
    { title: 'Corcovado day trips', intro: null, entries: departure.day },
    { title: 'Overnight and multi-day trips', intro: null, entries: departure.overnight },
    { title: 'Caño Island snorkeling', intro: 'These trips visit a separate marine reserve, not Corcovado National Park.', entries: departure.marine },
  ]))?.filter((group) => group.entries.length > 0);
  const hasOptions = (groups?.length ?? options.length) > 0;
  const crumbs = [{ label: 'Home', href: '/' }, ...(parent ? [parent] : []), { label: guide.title, href: guide.path }];
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.label, item: new URL(item.href, origin).href })) };
  return (
    <div className="wrap inner-page">
      <nav aria-label="Breadcrumbs" className="breadcrumbs">
        {crumbs.slice(0, -1).map((crumb) => <Link key={crumb.href} href={crumb.href}>{crumb.label}</Link>)}
        <span aria-current="page">{guide.title}</span>
      </nav>
      <div className="guide-hero">
        <div className="page-intro"><p className="eyebrow"><MapPin size={17} /> {guide.category}</p><h1>{guide.title}</h1><p>{guide.summary}</p>{hasOptions && <a className="button button-green" href="#route-options">See route options <ArrowRight size={17} /></a>}</div>
        <figure><div className="guide-hero-photo"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 94vw, 545px" preload /></div><figcaption><Link href="/photo-credits">Stock photo</Link>{parent?.href === '/from' ? ' · Corcovado area' : ''}</figcaption></figure>
      </div>
      <dl className="facts-row">{guide.facts.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <div className="guide-content">
        <section className="guide-prose" aria-label="Trip planning notes">{guide.sections.map(({ title, body }) => (
          <div key={title}><h2>{title}</h2><p>{body}</p></div>
        ))}</section>
        <aside>
          <div className="sources">
            <h2>Sources to check</h2>
            <p>Confirm current conditions and booking rules with the official authority or the provider.</p>
            {guide.sources.map(({ label, url }) => <a href={url} key={url} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={16} /></a>)}
          </div>
          <RelatedLinks slugs={guide.related} />
        </aside>
      </div>
      {hasOptions && (
        <section id="route-options" className="section" aria-labelledby="route-title">
          <p className="eyebrow">Compare real itineraries</p>
          <h2 id="route-title">{guide.tours?.title ?? 'Route options'}</h2>
          {guide.tours && <p className="section-detail">{guide.tours.intro}</p>}
          <AffiliateNote />
          {groups ? groups.map(({ title, intro, entries }, index) => (
            <div className="result-group" key={title}>
              <h3>{title}</h3>
              {intro && <p>{intro}</p>}
              <TourCollection entries={entries} titleTag="h4" placement={`guide-${guide.slug}-${index + 1}`} />
            </div>
          )) : <TourCollection entries={options} placement={`guide-${guide.slug}`} />}
        </section>
      )}
      {guide.slug === 'sirena' && <WildlifeGallery variant="sirena" />}
      {guide.slug === 'cano-island' && <WildlifeGallery variant="cano" />}
      <section className="section closing-section"><PlannerCallout /></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }} />
    </div>
  );
}
