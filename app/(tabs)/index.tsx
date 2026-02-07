import { Image } from 'expo-image';
import { StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MemberCard } from '@/components/MemberCard';
import { Member } from '@/constants/types';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useThemeColor } from '@/hooks/use-theme-color';

const INITIAL_MEMBERS: Member[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    relation: 'Father',
  },
  {
    id: '2',
    firstName: 'Jane',
    lastName: 'Doe',
    relation: 'Mother',
  },
  {
    id: '3',
    firstName: 'Baby',
    lastName: 'Doe',
    relation: 'Son',
  },
];

export default function HomeScreen() {
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const iconColor = useThemeColor({}, 'icon');

  const handleAddMember = () => {
    const newMember: Member = {
      id: Date.now().toString(),
      firstName: 'New',
      lastName: 'Member',
      relation: 'Relative',
    };
    setMembers((prev) => [...prev, newMember]);
    Alert.alert('Member Added', 'A new dummy member has been added.');
  };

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
        <ThemedText type="title">Family Directory</ThemedText>
        <TouchableOpacity onPress={handleAddMember} style={styles.addButton}>
          <IconSymbol name="plus.circle.fill" size={30} color={iconColor} />
        </TouchableOpacity>
      </ThemedView>

      <ThemedView style={styles.listContainer}>
        {members.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  listContainer: {
    gap: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  addButton: {
    padding: 4,
  },
});
