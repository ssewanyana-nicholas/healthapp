import { useState, useRef } from 'react';
import { StyleSheet, View, Button, Image, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';

export default function ProfileScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);

  if (!permission) {
    return <ThemedView style={styles.container}><ThemedText>Requesting camera permission...</ThemedText></ThemedView>;
  }

  if (!permission.granted) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>We need camera permission to take photos</ThemedText>
        <Button title="Grant Permission" onPress={requestPermission} />
      </ThemedView>
    );
  }

  const takePhoto = async () => {
    if (cameraRef.current) {
      try {
        const photoData = await cameraRef.current.takePictureAsync();
        setPhoto(photoData.uri);
        Alert.alert('Photo taken!', 'Your profile photo has been updated.');
      } catch (error) {
        Alert.alert('Error', 'Failed to take photo');
      }
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Profile</ThemedText>
      {photo ? (
        <Image source={{ uri: photo }} style={styles.photo} />
      ) : (
        <CameraView style={styles.camera} ref={cameraRef} />
      )}
      <Button title={photo ? "Retake Photo" : "Take Photo"} onPress={photo ? () => setPhoto(null) : takePhoto} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  camera: {
    width: 300,
    height: 400,
    marginVertical: 20,
    borderRadius: 12,
  },
  photo: {
    width: 300,
    height: 400,
    marginVertical: 20,
    borderRadius: 12,
  },
});