import { Appointment } from '../models/types';

// In-memory storage for demo (since AsyncStorage has issues)
let appointmentsStore: Appointment[] = [
  {
    id: '1',
    doctorId: '1',
    dateTime: '2025-09-16T09:00',
    status: 'booked',
  },
];

export const getAppointments = async (): Promise<Appointment[]> => {
  console.log('Loading appointments from memory...');
  console.log('Loaded appointments:', appointmentsStore.length);
  return [...appointmentsStore];
};

export const saveAppointment = async (appointment: Appointment): Promise<void> => {
  appointmentsStore.push(appointment);
  console.log('Saved appointment, total:', appointmentsStore.length);
};

export const updateAppointment = async (updatedAppointment: Appointment): Promise<void> => {
  const index = appointmentsStore.findIndex(a => a.id === updatedAppointment.id);
  if (index !== -1) {
    appointmentsStore[index] = updatedAppointment;
    console.log('Updated appointment');
  }
};