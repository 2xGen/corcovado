import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/experience-card';
import { PlannerForm } from '@/components/planner-form';
import { experiences, featured } from '@/lib/catalog';
import { bases, budgets, interests, lengths, pickExperiences, readPreferences, type Query } from '@/lib/planner';
import { pageMetadata } from '@/lib/site';

const title = 'Plan your Corcovado trip';
const description = 'Find Corcovado experiences that suit your departure town, time, interests and budget. Compare what you can book and what you still need to confirm.';

export async function generateMetadata({ searchParams }: { searchParams: Promise<Query> }) {
  return pageMetadata(title, description, '/plan', Object.keys(await searchParams).length > 0);
}

export default async function PlanPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const submitted = ['base', 'time', 'interest', 'budget'].some((key) => key in query);
  const preferences = readPreferences(query);
  const { interestMatches, otherRoutes, checkBudget, nearby, closestBudget, closestLength, closestBase } = pickExperiences(experiences, preferences);
  const base = preferences.base === 'any' ? 'Any departure' : preferences.base === 'uvita-or-sierpe' ? 'Uvita or Sierpe' : bases[preferences.base];
  const timeLabel = preferences.time === 'any' ? 'a flexible trip length' : lengths[preferences.time].toLowerCase();
  const budgetLabel = preferences.budget === 'any' ? 'a flexible budget' : budgets[preferences.budget];
  const usedFallback = closestBudget.length + closestLength.length + closestBase.length > 0;
  const fallbackNotes = [
    closestBudget.length > 0 ? `These ${base === 'Any departure' ? '' : `${base} `}trips keep your departure and trip length, with the closest listed starting prices to ${budgetLabel}.` : '',
    closestLength.length > 0 ? `${base === 'Any departure' ? 'The selected towns list' : `${base} lists`} ${closestLength.every((entry) => entry.length === closestLength[0].length) ? lengths[closestLength[0].length].toLowerCase() : 'other trip lengths'} as the closest match to ${timeLabel}.` : '',
    closestBase.length > 0 ? `${preferences.time === 'any' ? 'Other departure towns are' : `${lengths[preferences.time]} listings from other towns are`} shown separately, and each card shows the actual starting town.` : '',
  ].filter(Boolean);
  return (
    <div className="wrap inner-page">
      <header className="page-intro"><p className="eyebrow"><Compass size={18} /> Personal trip planner</p><h1>{title}</h1><p>{description}</p></header>
      <PlannerForm value={preferences} />
      {submitted ? (
        <section className="section results" id="results" aria-labelledby="results-title">
          <p className="eyebrow">Your shortlist</p><h2 id="results-title">Corcovado routes for your plans</h2>
          <ul className="pill-list" aria-label="Your preferences">
            <li>{base}</li><li>{preferences.time === 'any' ? 'Flexible length' : lengths[preferences.time]}</li>
            <li>{interests[preferences.interest]}</li><li>{preferences.budget === 'any' ? 'Flexible budget' : budgets[preferences.budget]}</li>
          </ul>
          <p className="section-detail">These are route suggestions, not confirmed departures. Budget matching uses dated starting prices in USD per person. Operators confirm seats, minimum ages, boarding needs and final prices.</p>
          <AffiliateNote />
          {interestMatches.length > 0 && <div className="result-group"><h3>Matches your route and interests</h3><TourCollection entries={interestMatches} variant="horizontal" titleTag="h4" placement="planner-matches" /></div>}
          {otherRoutes.length > 0 && <div className="result-group"><h3>Other options from your selected base</h3><p>These fit the departure, time and budget filters, but aren’t tagged for your main priority.</p><TourCollection entries={otherRoutes} variant="horizontal" titleTag="h4" placement="planner-other" /></div>}
          {checkBudget.length > 0 && <div className="result-group"><h3>Check pricing against your budget</h3><p>These match your departure and time, but either don’t have a starting price or aren’t priced in USD per person.</p><TourCollection entries={checkBudget} variant="horizontal" titleTag="h4" placement="planner-check-budget" /></div>}
          {usedFallback && (
            <div className="notice">
              <h3>Closest routes for these preferences</h3>
              <p>{fallbackNotes.join(' ')}</p>
              <Link className="text-link" href="/tours">Browse the full catalog <ArrowRight size={17} /></Link>
            </div>
          )}
          {closestBudget.length > 0 && <div className="result-group"><h3>Closest starting prices</h3><p>These keep your departure town and trip length. Check the starting price against {budgetLabel} before booking.</p><TourCollection entries={closestBudget} variant="horizontal" titleTag="h4" placement="planner-closest-budget" /></div>}
          {closestLength.length > 0 && <div className="result-group"><h3>Closest trip length from {base === 'Any departure' ? 'your search' : base}</h3><p>These keep your departure town. Interest matches are listed first, then the nearest starting prices.</p><TourCollection entries={closestLength} variant="horizontal" titleTag="h4" placement="planner-closest-length" /></div>}
          {closestBase.length > 0 && <div className="result-group"><h3>{preferences.time === 'any' ? 'Options from other departure towns' : `${lengths[preferences.time]} from other departure towns`}</h3><p>These match the trip length you asked for. Each card shows the actual departure town.</p><TourCollection entries={closestBase} variant="horizontal" titleTag="h4" placement="planner-closest-base" /></div>}
          {nearby.length > 0 && <div className="result-group"><h3>Nearby alternative: Caño Island</h3><p>This outing visits the marine reserve, not Corcovado National Park. Check current prices before comparing budgets.</p><TourCollection entries={nearby} variant="compact" titleTag="h4" placement="planner-nearby" /></div>}
        </section>
      ) : (
        <section className="section" id="results">
          <h2>Start with the logistics</h2>
          <p className="section-detail">A day trip from Uvita may visit San Pedrillo, while a boat from Puerto Jiménez can take you to Sirena. An overnight package might sleep in Drake Bay, a refuge, or the actual ranger station. Decide what you want the trip to include before comparing prices.</p>
          <div className="inline-links"><Link href="/stations/sirena-vs-san-pedrillo">Compare the stations <ArrowRight size={16} /></Link><Link href="/permits-and-guides">Understand park permits <ArrowRight size={16} /></Link></div>
          <div className="result-group">
            <h3>Two itinerary ideas</h3>
            <p>Compare a guided wildlife walk with a night inside the park before choosing how much time to spend.</p>
            <AffiliateNote />
            <TourCollection entries={featured.filter(({ stations }) => stations.includes('sirena'))} variant="compact" titleTag="h4" placement="planner-ideas" />
          </div>
        </section>
      )}
    </div>
  );
}
