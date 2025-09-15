import { useEffect, useState } from 'react';
import { StyleSheet, FlatList, View, Text, Button, Alert } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { getAppointments, updateAppointment } from '@/lib/storage';
import { Appointment } from '@/models/types';
import { mockDoctors } from '@/models/data';

export default function AppointmentsScreen() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const router = useRouter();

  const loadAppointments = async () => {
    const data = await getAppointments();
    setAppointments(data.filter(a => a.status === 'booked').sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()));
  };

  useFocusEffect(() => {
    loadAppointments();
  });

  const handleCancel = async (appointment: Appointment) => {
    Alert.alert(
      'Cancel Appointment',
      'Are you sure you want to cancel this appointment?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          onPress: async () => {
            const updated = { ...appointment, status: 'cancelled' as const };
            await updateAppointment(updated);
            loadAppointments();
          },
        },
      ]
    );
  };

  const handleReschedule = (appointment: Appointment) => {
    (router as any).push(`/doctor/${appointment.doctorId}`);
  };

  const renderAppointment = ({ item }: { item: Appointment }) => {
    const doctor = mockDoctors.find(d => d.id === item.doctorId);
    return (
      <View style={styles.appointmentItem}>
        <Text style={styles.doctorName}>Dr. {doctor?.name}</Text>
        <Text style={styles.details}>Specialty: {doctor?.specialty}</Text>
        <Text style={styles.details}>Location: {doctor?.location}</Text>
        <Text style={styles.date}>📅 {new Date(item.dateTime).toLocaleString()}</Text>
        <View style={styles.buttonContainer}>
          <Button title="Reschedule" onPress={() => handleReschedule(item)} color="#007AFF" />
          <Button title="Cancel" onPress={() => handleCancel(item)} color="#FF3B30" />
        </View>
      </View>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">My Appointments</ThemedText>
      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id}
        renderItem={renderAppointment}
        ListEmptyComponent={<ThemedText style={styles.emptyText}>No upcoming appointments</ThemedText>}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  appointmentItem: {
    padding: 16,
    marginVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  details: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  date: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#999',
  },
});
