import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appointment } from '../models/types';

const APPOINTMENTS_KEY = 'appointments';

export const getAppointments = async (): Promise<Appointment[]> => {
  try {
    const data = await AsyncStorage.getItem(APPOINTMENTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting appointments:', error);
    return [];
  }
};

export const saveAppointment = async (appointment: Appointment): Promise<void> => {
  try {
    const appointments = await getAppointments();
    appointments.push(appointment);
    await AsyncStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
  } catch (error) {
    console.error('Error saving appointment:', error);
  }
};

export const updateAppointment = async (updatedAppointment: Appointment): Promise<void> => {
  try {
    const appointments = await getAppointments();
    const index = appointments.findIndex(a => a.id === updatedAppointment.id);
    if (index !== -1) {
      appointments[index] = updatedAppointment;
      await AsyncStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
    }
  } catch (error) {
    console.error('Error updating appointment:', error);
  }
};