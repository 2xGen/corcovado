const VIATOR_HOSTS = new Set(['www.viator.com', 'viator.com']);
const VIATOR_CAMPAIGN = 'corcovado';

function withViatorCampaign(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && VIATOR_HOSTS.has(url.hostname)) {
      url.searchParams.set('campaign', VIATOR_CAMPAIGN);
    }
    return url.toString();
  } catch {
    return value;
  }
}

// Keep Partner API attribution parameters, then add the site campaign tag.
export function tourBookingUrl(editorialUrl: string, partnerUrl?: string | null) {
  return withViatorCampaign(partnerUrl ?? editorialUrl);
}

export function isAttributedTourUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && VIATOR_HOSTS.has(url.hostname)
      && /^P\d+$/.test(url.searchParams.get('pid') ?? '') && /^\d+$/.test(url.searchParams.get('mcid') ?? '');
  } catch {
    return false;
  }
}
