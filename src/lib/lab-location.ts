import { Lab } from '@/types/database';

export function formatLabLocation(lab: Lab): string {
  if (!lab.room_number) return lab.location;
  return [lab.block, `Room ${lab.room_number}`, lab.floor].filter(Boolean).join(' · ');
}
