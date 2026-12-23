import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { type Guide, guides } from '@/lib/guides';
import { images } from '@/lib/images';

export function GuideCard({ guide, label, caption }: { guide: Guide; label?: string; caption?: string }) {
  const image = images[guide.image];
  return (
    <Link href={guide.path} className="guide-card">
      <Image src={image.src} alt={image.alt} fill sizes="(max-width: 650px) 94vw, (max-width: 950px) 48vw, 400px" />
      <div className="guide-card-info">
        <p>{caption ?? guide.category}</p>
        <h3>{label ?? guide.title}</h3>
      </div>
      <span className="guide-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
    </Link>
  );
}

export function DepartureLinks() {
  const starts = [
    { title: 'Drake Bay', note: 'Sirena and San Pedrillo by boat', slug: 'drake-bay' },
    { title: 'Puerto Jiménez', note: 'Sirena by boat or La Leona on foot', slug: 'puerto-jimenez' },
    { title: 'Sierpe', note: 'Direct excursions or a separate Drake Bay shuttle', slug: 'sierpe' },
    { title: 'Uvita', note: 'Boat day trips to San Pedrillo', slug: 'uvita' },
  ];
  return <div className="departure-list">{starts.map(({ title, note, slug }) => (
    <Link key={slug} href={`/from/${slug}`} className="departure-link">
      <span className="departure-icon"><MapPin size={20} strokeWidth={1.6} /></span>
      <span><strong>{title}</strong><small>{note}</small></span><ArrowRight size={18} />
    </Link>
  ))}</div>;
}

export function RelatedLinks({ slugs }: { slugs: string[] }) {
  const related = slugs.flatMap((slug) => guides.find((guide) => guide.slug === slug) ?? []);
  if (!related.length) return null;
  return (
    <div className="related-links">
      <h2>Keep planning</h2>
      {related.map(({ title, path }) => <Link key={path} href={path}>{title} <ArrowRight size={17} /></Link>)}
    </div>
  );
}
