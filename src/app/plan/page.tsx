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
  const { interestMatches, otherRoutes, checkBudget, nearby, matchingBaseAndTime } = pickExperiences(experiences, preferences);
  const base = preferences.base === 'any' ? 'Any departure' : preferences.base === 'uvita-or-sierpe' ? 'Uvita or Sierpe' : bases[preferences.base];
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
          {interestMatches.length === 0 && otherRoutes.length === 0 && checkBudget.length === 0 && (
            <div className="notice">
              <h3>No matching route in this catalog yet</h3>
              <p>{matchingBaseAndTime ? 'Try a more flexible budget. A listing outside your range has not been silently substituted.' : 'Try a different starting town or allow more time. We haven’t shown routes from elsewhere as if they were local.'}</p>
              <Link className="text-link" href="/tours">Browse the full catalog <ArrowRight size={17} /></Link>
            </div>
          )}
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
