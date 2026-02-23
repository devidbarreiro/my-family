import { Image } from 'expo-image';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HomeScreen() {
  const familyMembers = [
    { id: '1', name: 'Dad', color: '#FFD700' },
    { id: '2', name: 'Mom', color: '#FF69B4' },
    { id: '3', name: 'Kid 1', color: '#87CEFA' },
    { id: '4', name: 'Kid 2', color: '#90EE90' },
  ];

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Family Hub</ThemedText>
      </ThemedView>
      <ThemedText style={styles.subtitle}>Welcome back, Family!</ThemedText>

      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>Family Members</ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.membersContainer}>
          {familyMembers.map((member) => (
            <View key={member.id} style={styles.memberItem}>
              <View style={[styles.avatar, { backgroundColor: member.color }]} />
              <ThemedText style={styles.memberName}>{member.name}</ThemedText>
            </View>
          ))}
        </ScrollView>
      </ThemedView>

      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>Quick Actions</ThemedText>
        <View style={styles.actionsContainer}>
          <Link href="/shopping" asChild>
            <TouchableOpacity style={styles.actionButton}>
              <IconSymbol name="cart.fill" size={32} color="white" />
              <ThemedText style={styles.actionText}>Shopping List</ThemedText>
            </TouchableOpacity>
          </Link>

          <TouchableOpacity style={styles.actionButton} onPress={() => alert('Calendar feature coming soon!')}>
            <IconSymbol name="calendar" size={32} color="white" />
            <ThemedText style={styles.actionText}>Calendar</ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  subtitle: {
    marginBottom: 16,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  membersContainer: {
    gap: 16,
  },
  memberItem: {
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  memberName: {
    fontSize: 14,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 16,
    flexWrap: 'wrap',
  },
  actionButton: {
    backgroundColor: '#0a7ea4',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '47%',
    gap: 8,
  },
  actionText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
