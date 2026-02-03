import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface ShoppingItem {
  id: string;
  text: string;
  completed: boolean;
}

export default function ShoppingScreen() {
  const [text, setText] = useState('');
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const colorScheme = useColorScheme();
  const theme = colorScheme ?? 'light';

  const addItem = () => {
    if (text.trim().length === 0) return;
    setItems([...items, { id: Date.now().toString(), text, completed: false }]);
    setText('');
  };

  const toggleItem = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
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

      <View style={styles.inputContainer}>
        <TextInput
          style={[
            styles.input,
            { color: Colors[theme].text, borderColor: Colors[theme].icon },
          ]}
          placeholder="Add item..."
          placeholderTextColor={Colors[theme].icon}
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity onPress={addItem} style={styles.addButton}>
          <IconSymbol name="plus" size={24} color={Colors[theme].background} />
        </TouchableOpacity>
      </View>

      <View style={styles.listContainer}>
        {items.map((item) => (
            <View key={item.id} style={styles.itemContainer}>
                <TouchableOpacity onPress={() => toggleItem(item.id)} style={styles.itemTextContainer}>
                    <IconSymbol
                        name={item.completed ? "checkmark.circle.fill" : "circle"}
                        size={24}
                        color={item.completed ? Colors[theme].tint : Colors[theme].text}
                    />
                    <ThemedText style={[styles.itemText, item.completed && styles.completedText]}>
                        {item.text}
                    </ThemedText>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => removeItem(item.id)}>
                    <IconSymbol name="trash" size={24} color="#ff4444" />
                </TouchableOpacity>
            </View>
        ))}
        {items.length === 0 && (
             <ThemedText style={{ textAlign: 'center', marginTop: 20, opacity: 0.5 }}>
                 No items in the list.
             </ThemedText>
        )}
      </View>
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
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#0a7ea4',
    padding: 10,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    gap: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: 'rgba(150, 150, 150, 0.1)',
    borderRadius: 8,
  },
  itemTextContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      flex: 1,
  },
  itemText: {
    fontSize: 16,
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
});
