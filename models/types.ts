export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  location: string;
  availableSlots: string[]; // e.g., ['2023-10-01T10:00', ...]
}

export interface Appointment {
  id: string;
  doctorId: string;
  dateTime: string;
  status: 'booked' | 'cancelled';
}