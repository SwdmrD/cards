import React, { useEffect, useState } from 'react';
// ... інші імпорти ...
import { supabase } from "@/lib/supabase"; // Припускаємо, що це правильний шлях
import { FlatList, View, Text, StyleSheet } from 'react-native';
import ParallaxScrollView from "@/components/parallax-scroll-view";
import {ThemedText} from "@/components/themed-text";
import {ThemedView} from "@/components/themed-view"; // Додайте Text, View

// Визначення типу для записів з 'd' (для TypeScript)
interface DItem {
  id: number;
  title: string; // Або інше поле, яке ви виводите
  [key: string]: any; // Дозволяє будь-які інші поля
}

// Функція для отримання даних з таблиці 'd' (винесена з прикладу)
async function fetchFromDTable() {
  try {
    let { data, error } = await supabase
        .from('d')
        .select('*')
        .order('id', { ascending: true });

    if (error) {
      console.error(`Помилка при отриманні даних з таблиці 'd':`, error.message);
      return null;
    }
    return data as DItem[];
  } catch (err) {
    console.error("Непередбачена помилка при вибірці з 'd':", err);
    return null;
  }
}


export default function HomeScreen() {
  const [items, setItems] = useState<DItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadItems = async () => {
      setLoading(true);
      const data = await fetchFromDTable();
      if (data) {
        setItems(data);
      }
      setLoading(false);
    };

    loadItems();
  }, []);

  return (
        <ThemedView>
          <ThemedText type="title">Welcome😊😊😊івукаепнг😊😊!</ThemedText>
          {/* ... */}
          {loading ? (
              <ThemedText>Завантаження даних з 'd'...</ThemedText>
          ) : (
              <FlatList
                  data={items}
                  keyExtractor={(item) => item.id.toString()}
                  renderItem={({ item }) => (
                      <View><Text>ID: {item.id}, Title: {item.title || 'No Title'}</Text></View>
                  )}
              />
          )}
        </ThemedView>
  );
}