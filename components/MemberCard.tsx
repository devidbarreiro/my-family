import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { Member } from '@/constants/types';
import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useThemeColor } from '@/hooks/use-theme-color';

interface MemberCardProps {
  member: Member;
}

export function MemberCard({ member }: MemberCardProps) {
  const iconColor = useThemeColor({}, 'icon');
  const backgroundColor = useThemeColor({ light: '#fff', dark: '#151718' }, 'background');

  return (
    <View style={[styles.card, { backgroundColor }]}>
      <View style={[styles.avatarContainer, { backgroundColor: useThemeColor({ light: '#eee', dark: '#333' }, 'background') }]}>
        {member.avatarUrl ? (
          <Image source={{ uri: member.avatarUrl }} style={styles.avatar} />
        ) : (
          <IconSymbol name="person.fill" size={30} color={iconColor} />
        )}
      </View>
      <View style={styles.infoContainer}>
        <ThemedText type="defaultSemiBold">{member.firstName} {member.lastName}</ThemedText>
        <ThemedText style={styles.relation}>{member.relation}</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  relation: {
    fontSize: 14,
    color: '#888',
    marginTop: 2,
  },
});
