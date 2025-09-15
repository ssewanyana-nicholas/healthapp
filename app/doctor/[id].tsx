import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View, Text, Button, FlatList, Alert } from 'react-native';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { mockDoctors } from '@/models/data';
import { Doctor } from '@/models/types';
import { saveAppointment } from '@/lib/storage';

export default function DoctorDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const doctor = mockDoctors.find(d => d.id === id) as Doctor;

  if (!doctor) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Doctor not found</ThemedText>
      </ThemedView>
    );
  }

  const handleBookSlot = async (slot: string) => {
    const appointment = {
      id: Date.now().toString(),
      doctorId: doctor.id,
      dateTime: slot,
      status: 'booked' as const,
    };
    await saveAppointment(appointment);
    Alert.alert('Success', 'Appointment booked!', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">{doctor.name}</ThemedText>
      <ThemedText>Specialty: {doctor.specialty}</ThemedText>
      <ThemedText>Location: {doctor.location}</ThemedText>
      <ThemedText>Rating: {doctor.rating} ⭐</ThemedText>
      <ThemedText type="subtitle">Available Slots:</ThemedText>
      <FlatList
        data={doctor.availableSlots}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <View style={styles.slot}>
            <Text>{new Date(item).toLocaleString()}</Text>
            <Button title="Book" onPress={() => handleBookSlot(item)} />
          </View>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  slot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    marginVertical: 6,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
});