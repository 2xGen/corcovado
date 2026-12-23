import type { Experience } from './catalog';
import { isMarineOnly } from './planner';
import { stationFromPrice } from './station-page';

export function departureParkTours(tours: readonly Experience[], origin: Experience['origin']) {
  return tours.filter((tour) => tour.origin === origin && !isMarineOnly(tour));
}

export function departureFromPrice(tours: readonly Experience[], origin: Experience['origin']) {
  return stationFromPrice(departureParkTours(tours, origin));
}

export function uvitaSanPedrilloFromPrice(tours: readonly Experience[]) {
  return stationFromPrice(
    departureParkTours(tours, 'uvita').filter((tour) => tour.length === 'day' && tour.stations.includes('san-pedrillo')),
  );
}

export function uvitaTours(tours: readonly Experience[]) {
  return tours.filter((tour) => tour.origin === 'uvita');
}

export function uvitaSanPedrilloDayTours(tours: readonly Experience[]) {
  return departureParkTours(tours, 'uvita').filter((tour) => tour.length === 'day' && tour.stations.includes('san-pedrillo'));
}

export function uvitaCanoTours(tours: readonly Experience[]) {
  return uvitaTours(tours).filter(isMarineOnly);
}

export function drakeBayTours(tours: readonly Experience[]) {
  return tours.filter((tour) => tour.origin === 'drake-bay');
}

export function drakeBayParkTours(tours: readonly Experience[]) {
  return departureParkTours(tours, 'drake-bay');
}

export function drakeBaySirenaDayTours(tours: readonly Experience[]) {
  return drakeBayParkTours(tours).filter((tour) => tour.length === 'day' && tour.stations.includes('sirena') && !tour.stations.includes('san-pedrillo'));
}

export function drakeBaySanPedrilloDayTours(tours: readonly Experience[]) {
  return drakeBayParkTours(tours).filter((tour) => tour.length === 'day' && tour.stations.includes('san-pedrillo') && !tour.stations.includes('sirena'));
}

export function drakeBayOvernightTours(tours: readonly Experience[]) {
  return drakeBayParkTours(tours).filter((tour) => tour.length === 'overnight' || tour.length === 'multi');
}

export function drakeBayCanoTours(tours: readonly Experience[]) {
  return drakeBayTours(tours).filter(isMarineOnly);
}

export function puertoJimenezTours(tours: readonly Experience[]) {
  return tours.filter((tour) => tour.origin === 'puerto-jimenez');
}

export function puertoJimenezSirenaDayTours(tours: readonly Experience[]) {
  return puertoJimenezTours(tours).filter((tour) => tour.length === 'day' && tour.stations.includes('sirena'));
}

export function puertoJimenezLaLeonaTours(tours: readonly Experience[]) {
  return puertoJimenezTours(tours).filter((tour) => tour.stations.includes('la-leona'));
}

export function puertoJimenezOvernightTours(tours: readonly Experience[]) {
  return puertoJimenezTours(tours).filter((tour) => tour.nightsInPark > 0 && tour.stations.includes('sirena'));
}

export function sierpeTours(tours: readonly Experience[]) {
  return tours.filter((tour) => tour.origin === 'sierpe');
}

export function sierpeDayTours(tours: readonly Experience[]) {
  return sierpeTours(tours).filter((tour) => tour.length === 'day');
}

export function sierpeSirenaDayTours(tours: readonly Experience[]) {
  return sierpeDayTours(tours).filter((tour) => tour.stations.includes('sirena') && !tour.stationMayVary);
}

export function sierpeConfirmStationDayTours(tours: readonly Experience[]) {
  return sierpeDayTours(tours).filter((tour) => tour.stationMayVary || (tour.stations.includes('san-pedrillo') && !tour.stations.includes('sirena')));
}

export function sierpePackageTours(tours: readonly Experience[]) {
  return sierpeTours(tours).filter((tour) => tour.length === 'multi' || tour.length === 'overnight');
}
