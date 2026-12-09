export interface Show {
  date: string;
  label: string;
  venue: string;
  time?: string;
  datetime?: string;
  location?: string;
  url?: string;
}

export const shows: Show[] = [
  { date: '2026-12-12', label: 'Dec 12, 2026', venue: 'Private show' },
  { date: '2026-12-18', label: 'Dec 18, 2026', venue: 'Private show' },
  { date: '2026-12-19', label: 'Dec 19, 2026', venue: 'Private show' },
  { date: '2026-12-24', label: 'Dec 24, 2026', venue: 'Private show' },
  { date: '2026-12-05', label: 'Dec 5, 2026', time: '1:30 PM', datetime: '2026-12-05T13:30:00-06:00', venue: "Austin Waldorf School’s Winter Fair", location: 'Austin, TX', url: 'https://www.austinwaldorf.org/community/festivals-celebrations/winter-fair' },
  { date: '2026-11-28', label: 'Nov 28, 2026', venue: 'Starfruit Lounge', location: 'Austin, TX' },
  { date: '2026-11-15', label: 'Nov 15, 2026', venue: 'Private house show', location: 'Austin, TX' },
  { date: '2026-09-25', label: 'Sep 25, 2026', venue: 'Southwest Regional Folk Alliance Artist Showcase', location: 'Austin, TX' },
];

// Use the local calendar date in Austin, not the visitor's time zone.
// A show remains upcoming through its event date, moving to past at midnight.
export function austinToday(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const part = (type: string) => parts.find(p => p.type === type)?.value;
  return [part('year'), part('month'), part('day')].join('-');
}

export function refreshShowLists() {
  const today = austinToday();
  document.querySelectorAll<HTMLElement>('[data-show-list]').forEach(list => {
    const upcoming = list.dataset.showList === 'upcoming';
    let visible = 0;
    list.querySelectorAll<HTMLElement>('[data-show-date]').forEach(row => {
      const date = row.dataset.showDate ?? '';
      row.hidden = upcoming ? date < today : date >= today;
      if (!row.hidden) visible++;
    });
    const empty = list.querySelector<HTMLElement>('[data-show-empty]');
    if (empty) empty.hidden = visible !== 0;
    const ul = list.querySelector<HTMLElement>('ul');
    if (ul) ul.hidden = visible === 0;
  });
}
