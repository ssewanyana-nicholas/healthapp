import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { mockDoctors } from '@/models/data';
import { Doctor } from '@/models/types';

export default function HomeScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  const filteredDoctors = mockDoctors.filter(doctor =>
    doctor.name.toLowerCase().includes(search.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(search.toLowerCase())
  );

  const renderDoctor = ({ item }: { item: Doctor }) => (
    <TouchableOpacity
      style={styles.doctorItem}
      onPress={() => (router as any).push(`/doctor/${item.id}`)}
    >
      <ThemedText type="subtitle">{item.name}</ThemedText>
      <ThemedText>Specialty: {item.specialty}</ThemedText>
      <ThemedText>Location: {item.location}</ThemedText>
      <ThemedText>Rating: {item.rating} ⭐</ThemedText>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Find a Doctor</ThemedText>
      <TextInput
        style={styles.searchInput}
        placeholder="Search by name or specialty..."
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={filteredDoctors}
        keyExtractor={(item) => item.id}
        renderItem={renderDoctor}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 16,
  },
  doctorItem: {
    padding: 16,
    marginVertical: 8,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
});
