import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { isAttributedTourUrl, tourBookingUrl } from '../src/lib/tour-booking.ts';
import { parseTourEvent, tourVariants } from '../src/lib/tour-events.ts';
import { listingFacts } from '../src/lib/tour-facts.ts';

const readData = async (name) => JSON.parse(await readFile(new URL(`../data/${name}.json`, import.meta.url), 'utf8'));

test('booking links retain the complete Viator attribution on imported products and add the campaign tag', async () => {
  const [seed, snapshot] = await Promise.all([readData('experiences'), readData('viator-public')]);
  for (const { viatorCode, url } of seed) {
    const incoming = snapshot.products[viatorCode]?.productUrl;
    const booking = tourBookingUrl(url, incoming);
    const source = new URL(incoming ?? url);
    const tagged = new URL(booking);
    assert.equal(tagged.origin, source.origin, viatorCode);
    assert.equal(tagged.pathname, source.pathname, viatorCode);
    for (const [name, value] of source.searchParams) {
      assert.equal(tagged.searchParams.get(name), value, `${viatorCode}:${name}`);
    }
    assert.equal(tagged.searchParams.get('campaign'), 'corcovado', viatorCode);
    assert.equal(isAttributedTourUrl(booking), Boolean(incoming), viatorCode);
  }
  assert.equal(isAttributedTourUrl('https://viator.example/tours/x?pid=P123&mcid=1'), false);
  assert.equal(new URL(tourBookingUrl('https://www.viator.com/tours/Drake-Bay/Sirena/d762-46340P1')).searchParams.get('campaign'), 'corcovado');
});

test('all tour card variants emit minimal placement events without an identifier or planner query', () => {
  for (const variant of tourVariants) {
    const expected = { event: 'impression', tourId: 'drake-sirena-day', pagePath: '/plan', variant, position: 1, placement: 'planner-matches' };
    assert.deepEqual(parseTourEvent({ ...expected, visitorId: 'ignore-me', filters: '?base=drake-bay' }), expected);
    for (const invalid of [{ position: 0 }, { position: '1' }, { pagePath: '/plan?budget=1' }, { placement: '<other>' }, { event: 'purchase' }, { variant: 'unknown' }]) {
      assert.equal(parseTourEvent({ ...expected, ...invalid }), null);
    }
  }
});

test('unverified or conflicting booking facts are not filled with defaults', () => {
  assert.deepEqual(listingFacts('UNKNOWN'), {});
  assert.equal(listingFacts('370064P1').format, 'Private tour');
  assert.equal(listingFacts('412886P2').maxGroup, 12);
  assert.equal(listingFacts('5622971P7').maxGroup, undefined);
  assert.equal(listingFacts('5606772P6').cancellation, undefined);
});
