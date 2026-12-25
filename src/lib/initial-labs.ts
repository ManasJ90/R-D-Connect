import { Lab } from '@/types/database';

export const INITIAL_LABS: Lab[] = [1, 2, 3].map(number => ({
  id: `lab-csbs-${number}`,
  department_id: 'dept-csbs',
  name: `Laboratory ${number}`,
  location: '',
  ...(number === 2 || number === 3 ? { room_number: 'B403', location: 'B403' } : {}),
  description: `Computer laboratory ${number} for the Computer Science & Business Systems department.`,
  photo_url: `/images/labs/csbs-lab-${number}.png`,
}));

const cseLabs = [
  ['analog-digital', 'Analog and Digital Electronics Laboratory & Microcontroller and Embedded System Laboratory', 'A-401'],
  ['data-structures', 'Data Structures Laboratory & Design and Analysis of Algorithm Laboratory', 'A-402'],
  ['skill-development', 'Skill Development Laboratory', 'A-403 A'],
  ['mobile-app', 'Mobile Application Development', 'A-403 B'],
];

export const CSE_LABS: Lab[] = cseLabs.map(([slug, name, room]) => ({
  id: `lab-cse-${slug}`,
  department_id: 'dept-cse',
  name,
  room_number: room,
  floor: 'IV Floor',
  location: `${room}, IV Floor`,
  description: '',
  photo_url: `/images/labs/cse-${slug}.png`,
}));

const aidsLabs = [
  ['data-structures', 'Data Structure and Design and Analysis of Algorithm Laboratory', 'B-205'],
  ['ade-microcontroller', 'ADE and Microcontroller Laboratory', 'B-206'],
];

export const AIDS_LABS: Lab[] = aidsLabs.map(([slug, name, room]) => ({
  id: `lab-aids-${slug}`,
  department_id: 'dept-aids',
  name,
  room_number: room,
  floor: 'Ground Floor',
  location: `${room}, Ground Floor`,
  description: '',
  photo_url: `/images/labs/aids-${slug}.png`,
}));

const civilLabs = [
  ['geotechnical', 'Geotechnical Engineering Lab', 'B004'],
  ['concrete-highway', 'Concrete & Highway Materials Lab', 'B001'],
  ['surveying', 'Surveying Practice Lab', 'B418'],
];

export const CIVIL_LABS: Lab[] = civilLabs.map(([slug, name, room]) => ({
  id: `lab-civil-${slug}`,
  department_id: 'dept-civil',
  name,
  room_number: room,
  block: 'B Block',
  location: `B Block ${room}`,
  description: '',
  photo_url: `/images/labs/civil-${slug}.png`,
}));

export const ECE_LABS: Lab[] = [
  ['electronics-devices-instrumentation', 'Electronics Devices and Instrumentation Laboratory'],
  ['digital-system-design', 'Digital System Design Laboratory'],
].map(([slug, name]) => ({
  id: `lab-ece-${slug}`,
  department_id: 'dept-ece',
  name,
  location: '',
  description: 'Third Semester',
  photo_url: `/images/labs/ece-${slug}.png`,
}));
