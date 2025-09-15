import { Doctor } from './types';

export const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Alice Johnson',
    specialty: 'Cardiology',
    rating: 4.8,
    location: 'Downtown Clinic',
    availableSlots: ['2025-09-16T09:00', '2025-09-16T10:00', '2025-09-17T14:00'],
  },
  {
    id: '2',
    name: 'Dr. Bob Smith',
    specialty: 'Dermatology',
    rating: 4.5,
    location: 'Skin Care Center',
    availableSlots: ['2025-09-16T11:00', '2025-09-17T15:00'],
  },
  {
    id: '3',
    name: 'Dr. Carol Lee',
    specialty: 'Pediatrics',
    rating: 4.9,
    location: 'Children\'s Hospital',
    availableSlots: ['2025-09-16T13:00', '2025-09-18T10:00'],
  },
];