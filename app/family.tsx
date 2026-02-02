
import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function FamilyScreen() {
  const router = useRouter();

  const handleCreateFamily = () => {
    // Implement create family logic here
    router.push('/home');
  };

  const handleJoinFamily = () => {
    // Implement join family logic here
    router.push('/join-family');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Family Options</Text>
      <Button title="Create a New Family" onPress={handleCreateFamily} />
      <Button title="Join an Existing Family" onPress={handleJoinFamily} />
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
});
