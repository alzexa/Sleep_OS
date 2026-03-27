export interface CaffeineDose {
  id: string;
  timeMinutes: number; // minutes from midnight
  amountMg: number;
}

const K = Math.LN2 / 342; // 5.7h half-life

export function caffeineLevel(doses: CaffeineDose[], atMinutes: number): number {
  return doses.reduce((sum, d) => {
    const dt = atMinutes - d.timeMinutes;
    return dt < 0 ? sum : sum + d.amountMg * Math.exp(-K * dt);
  }, 0);
}

export function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function parseTime(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + (m ?? 0);
}

export function sleepImpact(mg: number): { label: string; color: string } {
  if (mg < 20) return { label: 'Minimal', color: '#22c55e' };
  if (mg < 60) return { label: 'Low', color: '#84cc16' };
  if (mg < 120) return { label: 'Moderate', color: '#eab308' };
  if (mg < 200) return { label: 'High', color: '#f97316' };
  return { label: 'Severe', color: '#ef4444' };
}

export const PRESETS = [
  { label: 'Espresso', mg: 63 },
  { label: 'Drip coffee', mg: 140 },
  { label: 'Cold brew', mg: 200 },
  { label: 'Energy drink', mg: 80 },
  { label: 'Green tea', mg: 28 },
  { label: 'Black tea', mg: 47 },
];
