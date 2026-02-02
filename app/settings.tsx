
import { View, Text, TextInput, Button, StyleSheet, Switch } from 'react-native';
import { useState } from 'react';

export default function SettingsScreen() {
  const [question, setQuestion] = useState('¿Quién cena hoy?');
  const [days, setDays] = useState({
    monday: true,
    tuesday: true,
    wednesday: true,
    thursday: true,
    friday: true,
    saturday: false,
    sunday: false,
  });

  const handleSave = () => {
    // Implement save settings logic here
    console.log({ question, days });
  };

  const toggleDay = (day) => {
    setDays(prevDays => ({ ...prevDays, [day]: !prevDays[day] }));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.label}>Pregunta:</Text>
      <TextInput
        style={styles.input}
        value={question}
        onChangeText={setQuestion}
      />
      <Text style={styles.label}>Días de la semana:</Text>
      {Object.keys(days).map(day => (
        <View key={day} style={styles.dayContainer}>
          <Text>{day.charAt(0).toUpperCase() + day.slice(1)}</Text>
          <Switch
            value={days[day]}
            onValueChange={() => toggleDay(day)}
          />
        </View>
      ))}
      <Button title="Save" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
  label: {
    fontSize: 18,
    marginBottom: 8,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  dayContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
});
