import { StyleSheet, FlatList, TextInput, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type ShoppingItem = {
  id: string;
  title: string;
  completed: boolean;
};

export default function ShoppingScreen() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [newItem, setNewItem] = useState('');
  const colorScheme = useColorScheme();
  const theme = colorScheme ?? 'light';

  const addItem = () => {
    if (newItem.trim().length === 0) return;

    setItems((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        title: newItem.trim(),
        completed: false,
      },
    ]);
    setNewItem('');
  };

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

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

      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, { color: Colors[theme].text, borderColor: Colors[theme].icon }]}
          placeholder="Add new item"
          placeholderTextColor="#808080"
          value={newItem}
          onChangeText={setNewItem}
          onSubmitEditing={addItem}
        />
        <TouchableOpacity onPress={addItem}>
          <IconSymbol name="plus.circle.fill" size={40} color={Colors[theme].tint} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ThemedView style={styles.itemContainer}>
            <TouchableOpacity onPress={() => toggleItem(item.id)} style={styles.itemContent}>
              <IconSymbol
                name={item.completed ? 'checkmark.square.fill' : 'square'}
                size={24}
                color={Colors[theme].text}
              />
              <ThemedText style={[styles.itemText, item.completed && styles.completedText]}>
                {item.title}
              </ThemedText>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deleteItem(item.id)}>
              <IconSymbol name="trash.fill" size={24} color="#FF453A" />
            </TouchableOpacity>
          </ThemedView>
        )}
        scrollEnabled={false}
      />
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  itemContent: {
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
