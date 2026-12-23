import { experiences } from '@/lib/catalog';
import { guides } from '@/lib/guides';
import { parseTourEvent, tourEventBatchLimit } from '@/lib/tour-events';

const ids = new Set(experiences.map(({ id }) => id));
const paths = new Set(['/', '/plan', '/compare', '/tours', ...guides.map(({ path }) => path)]);
const maxBytes = 8192;
const headers = { 'Cache-Control': 'no-store' };

async function readEvents(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let text = '';
  let bytes = 0;
  try {
    for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
      bytes += chunk.value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(chunk.value, { stream: true });
    }
    return JSON.parse(text + decoder.decode()) as unknown;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const fetchSite = request.headers.get('sec-fetch-site');
  if (fetchSite !== null && fetchSite !== 'same-origin') return new Response(null, { status: 403, headers });
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') ?? '')) {
    return new Response(null, { status: 415, headers });
  }
  const values = await readEvents(request);
  if (!Array.isArray(values) || !values.length || values.length > tourEventBatchLimit) {
    return new Response(null, { status: 400, headers });
  }
  const events = values.map(parseTourEvent);
  if (events.some((event) => !event || !ids.has(event.tourId) || !paths.has(event.pagePath))) {
    return new Response(null, { status: 400, headers });
  }
  for (const event of events) console.info(JSON.stringify({ kind: 'tour_card', ...event }));
  return new Response(null, { status: 204, headers });
}
