import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check, ChevronDown, Clock3, Columns3, Info, MapPin, Mountain, Star, Ticket, UsersRound } from 'lucide-react';
import type { Experience } from '@/lib/catalog';
import { catalogRating } from '@/lib/catalog-filters';
import { images } from '@/lib/images';
import { bases, isMarineOnly, lengths, stations } from '@/lib/planner';
import { isAttributedTourUrl } from '@/lib/tour-booking';
import { durationText } from '@/lib/tour-display';
import { listingFacts } from '@/lib/tour-facts';
import type { TourCardVariant } from '@/lib/tour-events';
import styles from './tour-card.module.css';

const sizes: Record<TourCardVariant, string> = {
  grid: '(max-width: 560px) calc(100vw - 28px), (max-width: 980px) 46vw, (max-width: 1288px) 31vw, 390px',
  horizontal: '(max-width: 700px) calc(100vw - 36px), (max-width: 1288px) 28vw, 355px',
  compact: '(max-width: 560px) 110px, 135px',
};

function labelFor(entry: Experience) {
  if (entry.nightsInPark > 0) return 'Sleep inside the park';
  if (isMarineOnly(entry)) return 'Marine reserve';
  if (entry.stations.includes('sirena') && entry.stations.includes('san-pedrillo')) return 'Two ranger stations';
  if (listingFacts(entry.viatorCode).format === 'Private tour') return 'Private experience';
  return null;
}

function TourPhoto({ entry, variant }: { entry: Experience; variant: TourCardVariant }) {
  const photo = images[entry.image];
  const label = variant !== 'compact' && labelFor(entry);
  return (
    <figure className={styles.photo}>
      <Image src={entry.listingPhoto ?? photo.src} alt={entry.listingPhoto ? `Viator listing photo for ${entry.title}` : photo.alt} fill sizes={sizes[variant]} />
      {label && <span className={styles.label}>{label}</span>}
      <figcaption className={styles.photoCredit}>{entry.listingPhoto ? 'Tour photo via Viator' : 'Illustrative stock photo'}</figcaption>
    </figure>
  );
}

function TourRating({ value }: { value: NonNullable<Experience['viator']>['rating'] | undefined }) {
  const rating = catalogRating(value);
  if (!rating) return null;
  const score = rating.score.toFixed(1);
  const count = rating.count.toLocaleString('en-US');
  const reviews = `${count} ${rating.count === 1 ? 'review' : 'reviews'}`;
  return (
    <p className={styles.rating} aria-label={`${score} out of 5, ${reviews}, reported by Viator`}>
      <Star size={16} aria-hidden="true" /><strong>{score}</strong><span>({reviews})</span><span className={styles.ratingSource}>· Viator</span>
    </p>
  );
}

function TourFeatures({ entry }: { entry: Experience }) {
  const facts = listingFacts(entry.viatorCode);
  const features = [
    { Icon: Ticket, text: facts.parkEntry && 'Park entry included' },
    { Icon: UsersRound, text: [
      facts.format, facts.maxGroup && `max ${facts.maxGroup} guests`,
    ].filter(Boolean).join(' · ') },
    { Icon: Check, text: facts.lunch && 'Lunch included' },
    { Icon: Check, text: facts.snorkelingGear && 'Snorkel gear included' },
    { Icon: Mountain, text: facts.difficulty },
    { Icon: Info, text: facts.cancellation },
  ].flatMap(({ Icon, text }) => text ? [{ Icon, text }] : []);
  if (!features.length) return null;
  return <ul className={styles.features} role="list" aria-label="Listing highlights">{features.map(({ Icon, text }) => (
    <li key={text}><Icon size={15} aria-hidden="true" />{text}</li>
  ))}</ul>;
}

type TourCardProps = {
  entry: Experience;
  variant?: TourCardVariant;
  placement: string;
  position: number;
  titleTag?: 'h3' | 'h4';
  showCompare?: boolean;
  sectionAnchor?: string;
  recommendation?: string;
  rationale?: string;
  compareSelection?: { selected: boolean; toggle: (id: string) => void };
};

export function TourCard({ entry, variant = 'grid', placement, position, titleTag: Title = 'h3', showCompare = true,
  sectionAnchor, recommendation, rationale, compareSelection }: TourCardProps) {
  const duration = durationText(entry.viator?.duration) ?? lengths[entry.length];
  const destination = entry.stations.map((station) => stations[station]).join(' + ');
  const compact = variant === 'compact';
  return (
    <article className={`experience-card ${styles.card} ${styles[variant]}`} id={sectionAnchor}
      data-tour-id={entry.id} data-tour-variant={variant} data-tour-placement={placement} data-tour-position={position}>
      <TourPhoto entry={entry} variant={variant} />
      <div className={styles.body}>
        {recommendation && <p className={styles.editorial}>{recommendation}</p>}
        <p className={`card-kicker ${styles.location}`}><MapPin size={15} aria-hidden="true" />{bases[entry.origin]} <span aria-hidden="true">·</span> {destination}{entry.stationMayVary ? ' (confirm route)' : ''}</p>
        <Title className={styles.title}>{entry.title}</Title>
        <TourRating value={entry.viator?.rating} />
        <div className={styles.meta}>
          <p className={styles.duration}><Clock3 size={16} aria-hidden="true" />{duration}</p>
          {!compact && entry.supplier && <p className={styles.operator}>Operated by {entry.supplier}</p>}
        </div>
        {!compact && <>
          <p className={styles.description}>{entry.description}</p>
          <TourFeatures entry={entry} />
        </>}
        {compact && rationale && <p className={styles.description}>{rationale}</p>}
      </div>
      <div className={styles.checkout}>
        <TourRate price={entry.price} />
        <a className={styles.book} href={entry.url} target="_blank" rel="sponsored nofollow noopener noreferrer"
          data-tour-action={isAttributedTourUrl(entry.url) ? 'affiliate_click' : 'booking_click'}
          aria-label={`Check availability for ${entry.title} on Viator (opens in a new tab)`}>Check availability <ArrowUpRight size={17} aria-hidden="true" /></a>
        <div className={styles.secondary}>
          <p className={styles.bookingSource}>Booking via Viator</p>
          {showCompare && <Link className={styles.compare} href={`/compare?tour=${entry.id}`} prefetch={false}
            data-tour-action="compare_click" data-selected={compareSelection?.selected || undefined}
            aria-label={compareSelection ? `${compareSelection.selected ? 'Remove' : 'Add'} ${entry.title} ${compareSelection.selected ? 'from' : 'to'} comparison` : `Compare ${entry.title}`}
            onClick={compareSelection ? (event) => {
              if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                event.preventDefault();
                compareSelection.toggle(entry.id);
              }
            } : undefined}>
            {compareSelection?.selected ? <Check size={16} aria-hidden="true" /> : <Columns3 size={16} aria-hidden="true" />}
            {compareSelection?.selected ? 'Added' : 'Compare'}
          </Link>}
        </div>
      </div>
      {!compact && <details className={styles.details}>
        <summary>Before you book <ChevronDown size={16} aria-hidden="true" /></summary>
        <div>
          <p>{entry.approach}.</p>
          {entry.length !== 'day' && <p><strong>Lodging:</strong> {entry.sleep}.</p>}
          <p><strong>Confirm:</strong> {entry.confirm}</p>
          {listingFacts(entry.viatorCode).cancellation && <p>Check the cancellation terms for your selected booking option.</p>}
        </div>
      </details>}
    </article>
  );
}

function TourRate({ price }: { price: Experience['price'] }) {
  if (!price) return <p className={styles.unknownPrice}>See current price</p>;
  const { amount, currency = 'USD', unit = 'person' } = price;
  const formatted = amount.toLocaleString('en-US', { maximumFractionDigits: 2 });
  return (
    <p className={styles.rate} title={`Starting price checked ${price.checked}`}>
      <span>From</span><strong>{currency === 'USD' ? '$' : ''}{formatted}</strong><span>{currency} / {unit}</span>
    </p>
  );
}

export function TourCollection({ entries, variant = 'grid', titleTag, placement, anchorIds, selection, recommendations }: {
  entries: readonly Experience[];
  variant?: TourCardVariant;
  titleTag?: TourCardProps['titleTag'];
  placement: string;
  anchorIds?: boolean;
  selection?: { ids: readonly string[]; toggle: (id: string) => void };
  recommendations?: Readonly<Record<string, { label: string; rationale: string }>>;
}) {
  return <div className={`${styles.collection} ${styles[`${variant}Collection`]}`}>{entries.map((entry, index) => (
    <TourCard entry={entry} variant={variant} titleTag={titleTag} placement={placement} position={index + 1} key={entry.id}
      sectionAnchor={anchorIds ? `tour-${entry.id}` : undefined}
      compareSelection={selection ? { selected: selection.ids.includes(entry.id), toggle: selection.toggle } : undefined}
      recommendation={recommendations?.[entry.id]?.label} rationale={recommendations?.[entry.id]?.rationale} />
  ))}</div>;
}

export function AffiliateNote() {
  return <p className="affiliate-note">We may earn a commission if you book through Viator at no extra cost to you. Tour operators run the experiences; check exact dates, prices and inclusions on the booking site.</p>;
}
