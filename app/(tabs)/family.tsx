import { StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

const FAMILY_MEMBERS = [
  { id: '1', name: 'Dad', role: 'Admin' },
  { id: '2', name: 'Mom', role: 'Admin' },
  { id: '3', name: 'Alice', role: 'Child' },
  { id: '4', name: 'Bob', role: 'Child' },
];

export default function FamilyScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="people.fill"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">My Family</ThemedText>
      </ThemedView>
      <ThemedView style={styles.listContainer}>
        {FAMILY_MEMBERS.map((member) => (
          <ThemedView key={member.id} style={styles.memberItem}>
            <View style={styles.avatar}>
              <IconSymbol name="people.fill" size={24} color="#fff" />
            </View>
            <View style={styles.info}>
              <ThemedText type="subtitle">{member.name}</ThemedText>
              <ThemedText>{member.role}</ThemedText>
            </View>
          </ThemedView>
        ))}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  listContainer: {
    gap: 16,
  },
  memberItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(150, 150, 150, 0.1)',
    gap: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
  },
});
