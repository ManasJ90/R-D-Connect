import { Equipment } from '@/types/database';

export const CHEMISTRY_EQUIPMENT: Equipment[] = [
  ['ultrasonic-cleaner', 'Ultrasonic Cleaner'],
  ['muffle-furnace', 'Muffle Furnace'],
].map(([slug, name]) => ({
  id: `eq-chemistry-${slug}`,
  department_id: 'dept-chemistry',
  department_ids: ['dept-chemistry', 'dept-applied-science'],
  name,
  model_make: '',
  specifications: '',
  location: 'A103',
  status: 'not_specified',
  booking_contact: '',
  photo_url: `/images/equipment/${slug}.png`,
}));

export const A112_EQUIPMENT: Equipment[] = [
  ['digital-colorimeter', 'Digital Colorimeter'],
  ['fume-hood', 'Fume Hood'],
  ['digital-ph-meter-mk-vi', 'Digital pH Meter MK VI'],
].map(([slug, name]) => ({
  id: `eq-a112-${slug}`,
  department_id: 'dept-chemistry',
  department_ids: ['dept-chemistry', 'dept-applied-science'],
  name,
  model_make: '',
  specifications: '',
  location: 'A112',
  status: 'not_specified',
  booking_contact: '',
  photo_url: `/images/equipment/${slug}.png`,
}));

export const MECHANICAL_EQUIPMENT: Equipment[] = [
  ['francis-turbine-test-rig', 'Francis Turbine Test Rig'],
  ['multistage-centrifugal-pump', 'Multistage Centrifugal Pump'],
  ['venturimeter-orificemeter-setup', 'Venturimeter and Orificemeter Setup'],
].map(([slug, name]) => ({
  id: `eq-mechanical-${slug}`,
  department_id: 'dept-mech',
  name,
  model_make: '',
  specifications: '',
  location: '',
  status: 'not_specified',
  booking_contact: '',
  photo_url: `/images/equipment/${slug}.png`,
}));

export function equipmentInDepartment(equipment: Equipment, departmentId: string): boolean {
  return equipment.department_id === departmentId || !!equipment.department_ids?.includes(departmentId);
}
