import React from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const streaks = [
  { id: 'streak-1', label: 'Дні онлайн', value: 12 },
  { id: 'streak-2', label: 'Бездоганних доставок', value: 48 },
  { id: 'streak-3', label: 'Відгуків 5★', value: 31 },
];

const achievements = [
  {
    id: 'ach-1',
    title: 'Courier Sensei',
    note: '3 складні маршрути поспіль без затримок. Додай перевірку бейджа.',
    color: '#fbbf24',
  },
  {
    id: 'ach-2',
    title: 'Нічний пік',
    note: 'Симуляція нічної зміни з push-алертами. Задай три стани відпочинку.',
    color: '#60a5fa',
  },
  {
    id: 'ach-3',
    title: 'Zero Waste',
    note: 'Позначай повернені пакунки й автоматично відправляй на рециркуляцію.',
    color: '#34d399',
  },
];

const learningFeed = [
  {
    id: 'feed-1',
    time: '10:12',
    text: 'Завершив тренування “Live-route трекер”. Додай динамічні кольори статусів.',
  },
  {
    id: 'feed-2',
    time: '09:05',
    text: 'Перевірив 4 складські чек-листи. Потрібно додати вибір партії через QR.',
  },
  {
    id: 'feed-3',
    time: 'Вчора',
    text: 'Оновлено персональний ETA-алгоритм. Порівняй з версією з Explore.',
  },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <View style={styles.badge}>
            <Ionicons name="person-outline" size={30} color="#fff" />
          </View>
        </View>

        <View style={styles.heroText}>
          <Text style={styles.heroTitle}>NextDrop Pilot</Text>
          <Text style={styles.heroSubtitle}>Відстежуй прогрес і плануй наступні апдейти</Text>
        </View>

        <FlatList
          horizontal
          data={streaks}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
          contentContainerStyle={styles.streakRow}
          scrollEnabled
          renderItem={({ item }) => (
            <View>
              <Text style={styles.streakValue}>{item.value}</Text>
              <Text style={styles.streakLabel}>{item.label}</Text>
            </View>
          )}
        />

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Досягнення</Text>
            {achievements.map((item) => (
              <View key={item.id} style={[styles.achievementCard, { borderColor: item.color }]}> 
                <Ionicons name="ribbon-outline" size={18} color={item.color} />
                <View style={styles.achievementText}>
                  <Text style={styles.achievementTitle}>{item.title}</Text>
                  <Text style={styles.achievementNote}>{item.note}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Стрічка навчання</Text>
            {learningFeed.map((item) => (
              <View key={item.id} style={styles.feedRow}>
                <View style={styles.feedBadge}>
                  <Text style={styles.feedTime}>{item.time}</Text>
                </View>
                <Text style={styles.feedText}>{item.text}</Text>
              </View>
            ))}
          </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#ffffffff',
  },
  container: {
    padding: 20,
    paddingBottom: 32,
    gap: 24,
  },
  hero: {
    backgroundColor: '#111827',
    borderRadius: 24,
    padding: 20,
    gap: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#1f2937',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroText: {
    flex: 1,
    gap: 4,
  },
  heroTitle: {
    color: '#4e4e4eff',
    fontSize: 22,
    fontWeight: '700',
  },
  heroSubtitle: {
    color: '#747474ff',
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  achievementCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    gap: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementText: {
    marginLeft: 10,
    gap: 4,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  achievementNote: {
    color: '#475569',
  },
  feedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 6,
  },
  feedBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: '#e2e8f0',
  },
  feedTime: {
    fontWeight: '700',
    color: '#0f172a',
  },
  feedText: {
    flex: 1,
    color: '#334155',
  },
  streakRow: {
    gap: 12,
  },
  streakValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  streakLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#475569',
  },
});
