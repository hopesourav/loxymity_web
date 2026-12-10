/**
 * Private location (Loxymity 0527): a member who turned it on keeps no position on the server. Their
 * latest_locations row (and the live `latest_locations` broadcast) still arrives — battery, last seen
 * — but with lat / lng NULL and the sealed reading in `pl_ct`, which only their circle's phones can
 * open. The dashboard never draws such a row: Leaflet reads a NULL coordinate as 0 (a pin at 0,0, and
 * a "fit everyone" zoomed out to the whole world). It says where to look instead.
 *
 * During the member's own open SOS the phone uploads a plain position again (D5), and the row is
 * drawn like any other.
 */
import type { LatestLocation } from './types';

/** The words shown instead of a position. */
export const PRIVATE_LOCATION_TEXT = 'Private location — open the app';

/** A reading that holds a position: two finite numbers (never Number(null) = 0). */
export function hasPosition(
  loc: LatestLocation | null | undefined,
): loc is LatestLocation & { lat: number; lng: number } {
  return !!loc && typeof loc.lat === 'number' && typeof loc.lng === 'number'
    && Number.isFinite(loc.lat) && Number.isFinite(loc.lng);
}

/** A member's reading arrived without a position: Private location. */
export function isPrivateLocation(loc: LatestLocation | null | undefined): boolean {
  return !!loc && !hasPosition(loc);
}
