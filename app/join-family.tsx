
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';

export default function JoinFamilyScreen() {
  const [code, setCode] = useState('');
  const router = useRouter();

  const handleJoin = () => {
    // Implement join family logic using code
    console.log({ code });
    router.push('/home');
  };

  const handleScanQR = () => {
    // Implement QR code scanning logic
  };

  const handleShareLink = () => {
    // Implement sharing link via WhatsApp logic
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Join a Family</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Family Code"
        value={code}
        onChangeText={setCode}
      />
      <Button title="Join with Code" onPress={handleJoin} />
      <Button title="Scan QR Code" onPress={handleScanQR} />
      <Button title="Share Family Link" onPress={handleShareLink} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
});
