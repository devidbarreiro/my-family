import { StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ShoppingScreen() {
  const [items, setItems] = useState([
    { id: '1', name: 'Milk', checked: false },
    { id: '2', name: 'Bread', checked: false },
    { id: '3', name: 'Eggs', checked: false },
    { id: '4', name: 'Apples', checked: true },
  ]);

  const toggleItem = (id: string) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const colorScheme = useColorScheme();
  const iconColor = Colors[colorScheme ?? 'light'].icon;

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="cart.fill"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Shopping List</ThemedText>
      </ThemedView>
      <ThemedText>Keep track of what you need to buy.</ThemedText>

      <ThemedView style={styles.listContainer}>
        {items.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.itemContainer}
            onPress={() => toggleItem(item.id)}
          >
            <IconSymbol
              name={item.checked ? "checkmark.circle.fill" as any : "circle" as any}
              size={24}
              color={item.checked ? "#4CAF50" : iconColor}
            />
            <ThemedText style={[styles.itemText, item.checked && styles.checkedItemText]}>
              {item.name}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  listContainer: {
    gap: 16,
    marginTop: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  itemText: {
    fontSize: 18,
  },
  checkedItemText: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
});
