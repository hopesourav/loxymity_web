/**
 * The "Loxymity Help" how-to videos on YouTube (public since 2026-12-26), linked from /help/.
 *
 * The app shows the same videos (Settings → Help & Support → Video guides) from its own list,
 * `src/lib/helpVideos.ts` in the app repo; the app's `websiteHelpVideos` test fails when the two
 * disagree on a key or an id. A re-recorded video is a NEW YouTube id: change it in both.
 * The list of record is the series plan (Loxymity-Social-Videos/31-help/PLAN.md).
 *
 * The videos were recorded on Android; the section says so.
 */

export const HELP_PLAYLIST_URL = 'https://www.youtube.com/playlist?list=PLZH1tQQNFFG8';

export type HelpVideoKey =
  | 'setUp' | 'createCircle' | 'addSomeone' | 'join'
  | 'map' | 'tapPerson' | 'history' | 'bell'
  | 'places' | 'trips' | 'schedule'
  | 'sos' | 'safetyAlerts'
  | 'shareLive' | 'privacy'
  | 'owners' | 'chat'
  | 'notUpdating' | 'newPhone'
  | 'simpleMode' | 'plans';

export type HelpVideo = { key: HelpVideoKey; id: string; title: string; seconds: number };

/** In the order /help/ shows them: a problem first, then the app from setting up onwards. */
export const HELP_VIDEO_GROUPS: { title: string; videos: HelpVideo[] }[] = [
  { title: 'Something not working?', videos: [
    { key: 'notUpdating', id: 'bZErdqC6x7w', title: 'Location not updating? How to fix it', seconds: 198 },
    { key: 'newPhone', id: 'RaySK6mlbho', title: 'A new phone, one phone at a time, and a lost phone', seconds: 105 },
  ] },
  { title: 'Getting started', videos: [
    { key: 'setUp', id: 'xOLh4uiny2M', title: 'How to set up Loxymity', seconds: 268 },
    { key: 'createCircle', id: 'HcMF5uyDR3M', title: 'How to create a circle', seconds: 127 },
    { key: 'addSomeone', id: 'KtEWswzKD6E', title: 'How to add someone to your circle', seconds: 177 },
    { key: 'join', id: 'vZ8VUnd55Sc', title: 'How to join a circle, and approve a join request', seconds: 143 },
  ] },
  { title: 'The map', videos: [
    { key: 'map', id: 'Ri53FgTuEuI', title: 'The map explained: rings, badges and buttons', seconds: 242 },
    { key: 'tapPerson', id: 'xucYG1FUvGM', title: 'Tap a person: call, message, directions, Street View', seconds: 95 },
    { key: 'history', id: 'pJCPWyZXzzs', title: 'See where someone has been, and replay their day', seconds: 120 },
    { key: 'bell', id: 'NXKEKupNwsI', title: 'The bell and status card: what each message means', seconds: 110 },
  ] },
  { title: 'Places, trips and plans', videos: [
    { key: 'places', id: '1wJA7HYYDvg', title: 'Places: add home or school and get arrival alerts', seconds: 103 },
    { key: 'trips', id: 'e6BhsZHbb6o', title: 'Trips: share your journey and arrival time', seconds: 99 },
    { key: 'schedule', id: '9i9jhGsiJ8c', title: 'The Schedule: plan where someone should be', seconds: 106 },
  ] },
  { title: 'Safety', videos: [
    { key: 'sos', id: 'alVxkV2HrT8', title: 'How SOS works: send one, and answer one', seconds: 146 },
    { key: 'safetyAlerts', id: 'J4ndDi1bVFU', title: 'Crash check, fall detection, low battery and official warnings', seconds: 109 },
  ] },
  { title: 'Sharing and privacy', videos: [
    { key: 'shareLive', id: 'tlayzLFd3XA', title: 'Share links and LIVE', seconds: 133 },
    { key: 'privacy', id: 'iRv6SQQAgk0', title: 'Pause sharing, or hide your location from one circle', seconds: 110 },
  ] },
  { title: 'Circles and chat', videos: [
    { key: 'owners', id: 'gU1l-ze7hUk', title: 'Owners, removing someone, and leaving a circle', seconds: 149 },
    { key: 'chat', id: 'XZ27UOt1YCs', title: 'Chat and calls', seconds: 113 },
  ] },
  { title: 'More', videos: [
    { key: 'simpleMode', id: 'C9U_fekBVV8', title: 'Simple mode: big buttons for a parent or grandparent', seconds: 166 },
    { key: 'plans', id: 'O43_su4CJyA', title: 'Plans and billing, and deleting your account', seconds: 188 },
  ] },
];

/**
 * The complete walkthrough (~17 min, a chapter per video above), cut from the same recordings. Not in the groups:
 * written without a `key` so the app's `websiteHelpVideos` test still counts the 21 short videos; that test checks
 * this id against the app's HELP_WALKTHROUGH.
 */
export const HELP_WALKTHROUGH = { id: '8Epjr4qgVfI', title: 'Loxymity, the complete guide: every feature, step by step', seconds: 1051 };

const BY_KEY = new Map(HELP_VIDEO_GROUPS.flatMap((g) => g.videos).map((v) => [v.key, v]));

export function helpVideo(key: HelpVideoKey): HelpVideo {
  const v = BY_KEY.get(key);
  if (!v) throw new Error(`no help video ${key}`);
  return v;
}

export const helpVideoUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** As YouTube shows it: 198 → "3:18". */
export const videoLength = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
