'use client';

import { useEffect } from 'react';
import { parseTourEvent, tourEventBatchLimit, type TourEvent } from '@/lib/tour-events';

const cardSelector = '[data-tour-id][data-tour-variant][data-tour-placement][data-tour-position]';

function sendTourEvents(events: TourEvent[]) {
  for (let i = 0; i < events.length; i += tourEventBatchLimit) {
    void fetch('/api/tour-events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      keepalive: true,
      body: JSON.stringify(events.slice(i, i + tourEventBatchLimit)),
    }).catch(() => { /* Booking and comparison navigation never depend on analytics. */ });
  }
}

function eventFor(card: HTMLElement, event: string) {
  return parseTourEvent({
    event,
    tourId: card.dataset.tourId,
    pagePath: location.pathname.replace(/\/$/, '') || '/',
    variant: card.dataset.tourVariant,
    position: Number(card.dataset.tourPosition),
    placement: card.dataset.tourPlacement,
  });
}

export function TourTracking() {
  useEffect(() => {
    const main = document.querySelector('main');
    if (!main) return;
    const seen = new WeakSet<Element>();
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver((entries) => {
      if (document.visibilityState !== 'visible') return;
      const impressions: TourEvent[] = [];
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio < .25 || !target.isConnected || seen.has(target)) continue;
        const event = eventFor(target as HTMLElement, 'impression');
        if (event) impressions.push(event);
        seen.add(target);
        observer?.unobserve(target);
      }
      sendTourEvents(impressions);
    }, { threshold: .25 });

    const observeCards = (root: Element) => {
      if (root.matches(cardSelector) && !seen.has(root)) observer?.observe(root);
      for (const card of root.querySelectorAll(cardSelector)) if (!seen.has(card)) observer?.observe(card);
    };
    observeCards(main);
    const updates = new MutationObserver((records) => {
      for (const record of records) {
        for (const removed of record.removedNodes) {
          if (!(removed instanceof Element) || removed.isConnected) continue;
          observer?.unobserve(removed);
          for (const card of removed.querySelectorAll(cardSelector)) observer?.unobserve(card);
        }
        for (const added of record.addedNodes) if (added instanceof Element && added.isConnected) observeCards(added);
      }
    });
    updates.observe(main, { childList: true, subtree: true });

    function onVisibilityChange() {
      if (document.visibilityState === 'visible' && main) {
        observer?.disconnect();
        observeCards(main);
      }
    }

    function onAction(event: MouseEvent) {
      if ((event.type === 'auxclick' && event.button !== 1) || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLElement>('a[data-tour-action]');
      const card = link?.closest<HTMLElement>(cardSelector);
      if (!link || !card) return;
      const payload = eventFor(card, link.dataset.tourAction ?? '');
      if (payload) sendTourEvents([payload]);
    }

    document.addEventListener('visibilitychange', onVisibilityChange);
    main.addEventListener('click', onAction, true);
    main.addEventListener('auxclick', onAction, true);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      main.removeEventListener('click', onAction, true);
      main.removeEventListener('auxclick', onAction, true);
      observer?.disconnect();
      updates.disconnect();
    };
  }, []);

  return null;
}
