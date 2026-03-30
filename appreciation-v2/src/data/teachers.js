// src/data/teachers.js

export const TEACHERS = [
  {
    id:          'micah-regaspi',
    name:        'Micah Regaspi',
    subject:     'CP',
    subjectFull: 'Computer Programming',
    credential:  'micah regaspi - cp',
    salutation:  'Ms. Micah Regaspi',
    initial:     'MR',
    // PCU email that maps to this teacher (set the actual email below)
    pcuEmail:    'micahregaspi@pcu.edu.ph',
    sealColor:   { from:'#7C3AED', mid:'#A855F7', light:'#DDD6FE' },
    ribbonColor: '#7C3AED',
  },
  {
    id:          'jeanelle-relacion',
    name:        'Jeanelle Relacion',
    subject:     'Research',
    subjectFull: 'Research',
    credential:  'jeanelle relacion - research',
    salutation:  'Ms. Jeanelle Relacion',
    initial:     'JR',
    pcuEmail:    'jeanellerelacion@pcu.edu.ph',
    sealColor:   { from:'#065F46', mid:'#10B981', light:'#A7F3D0' },
    ribbonColor: '#059669',
  },
  {
    id:          'charlene-bayot',
    name:        'Charlene Bayot',
    subject:     'IP',
    subjectFull: 'Integrative Programming',
    credential:  'charlene bayot - ip',
    salutation:  'Ms. Charlene Bayot',
    initial:     'CB',
    pcuEmail:    'charlene.bayot@pcu.edu.ph',
    sealColor:   { from:'#991B1B', mid:'#EF4444', light:'#FECACA' },
    ribbonColor: '#DC2626',
  },
  {
    id:          'melisa-cabasi',
    name:        'Melisa Cabasi',
    subject:     'FP',
    subjectFull: 'Final Project',
    credential:  'melisa cabasi - fp',
    salutation:  'Ms. Melisa Cabasi',
    initial:     'MC',
    pcuEmail:    'melisacabasi@pcu.edu.ph',
    sealColor:   { from:'#92400E', mid:'#F59E0B', light:'#FDE68A' },
    ribbonColor: '#D97706',
  },
  {
    id:          'maureen-sylon',
    name:        'Maureen Sylon',
    subject:     'CP',
    subjectFull: 'Computer Programming',
    credential:  'maureen sylon - cp',
    salutation:  'Ms. Maureen Sylon',
    initial:     'MS',
    pcuEmail:    'maureensylon@pcu.edu.ph',
    sealColor:   { from:'#1E3A8A', mid:'#3B82F6', light:'#BFDBFE' },
    ribbonColor: '#2563EB',
  },
  {
    id:          'nadines-imus',
    name:        'Nadines Imus',
    subject:     'DS',
    subjectFull: 'Driving School',
    credential:  'nadines imus - ds',
    salutation:  'To Nadines Driving School',
    initial:     'NDS',
    pcuEmail:    'nadines@gmail.com',
    sealColor:   { from:'#065F46', mid:'#10B981', light:'#A7F3D0' },
    ribbonColor: '#059669',
  },


];

export const PCU_DOMAIN = 'pcu.edu.ph';

/** Match "Name - Subject" credential (case-insensitive, trimmed) */
export function resolveByCredential(input) {
  const norm = input.trim().toLowerCase();
  return TEACHERS.find(t => t.credential === norm) || null;
}

/** Match PCU email to a specific teacher */
export function resolveByEmail(email) {
  const norm = email.trim().toLowerCase();
  return TEACHERS.find(t => t.pcuEmail.toLowerCase() === norm) || null;
}

/** Check domain only */
export function isPCUEmail(email) {
  return email.trim().toLowerCase().endsWith(`@${PCU_DOMAIN}`);
}
