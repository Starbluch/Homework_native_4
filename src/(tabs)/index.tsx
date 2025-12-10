import React, { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import * as Location from 'expo-location';

const shortcutCards = [
  {
    id: 'short-1',
    title: 'Старт нового рейсу',
    subtitle: 'Збери 3 адреси й перевір плавність нативної навігації.',
    icon: 'navigate-outline',
    accent: '#fb923c',
  },
  {
    id: 'short-2',
    title: 'Додати відправку',
    subtitle: 'Створи мок-замовлення та відпрацюй просту форму.',
    icon: 'cube-outline',
    accent: '#0ea5e9',
  },
  {
    id: 'short-3',
    title: 'Тактильний фідбек',
    subtitle: 'Підключи Haptics, щоб підтверджувати натискання.',
    icon: 'cellular-outline',
    accent: '#a855f7',
  },
];

const activeDrops = [
  {
    id: 'DROP-402',
    client: 'Соломія К.',
    address: 'вул. Галицька, 9',
    eta: '12:45',
    status: 'У русі',
    progress: 0.68,
    note: 'Еспресо-сет + десерт, попросили безконтактну видачу.',
    color: '#1f2937',
  },
  {
    id: 'DROP-398',
    client: 'Команда Loft',
    address: 'SmartHub офіс',
    eta: '13:05',
    status: 'Готове до видачі',
    progress: 0.34,
    note: 'Замовлення чекає біля рецепції — потренуй push-алерт.',
    color: '#0f172a',
  },
];

const dayTimeline = [
  {
    id: 'timeline-1',
    title: 'Передрейсовий огляд',
    detail: 'Скануй QR з інвентаризацією перед виїздом.',
    time: '11:45',
    finished: true,
  },
  {
    id: 'timeline-2',
    title: 'Підхопити зерно',
    detail: 'Локально збережи чек-ін постачальника.',
    time: '12:05',
    finished: true,
  },
  {
    id: 'timeline-3',
    title: 'Маршрут NextStop',
    detail: 'Задай точки та потренуй індикатор на карті.',
    time: '12:30',
    finished: false,
  },
  {
    id: 'timeline-4',
    title: 'Перевірка видачі',
    detail: 'Додай підтвердження підпису клієнта.',
    time: '12:55',
    finished: false,
  },
];

const practiceModules = [
  {
    id: 'module-1',
    title: 'Push-оновлення',
    desc: 'Створи мок-сервіс, який через setTimeout змінює статуси.',
    chip: 'Notifications',
    chipColor: '#fb7185',
  },
  {
    id: 'module-2',
    title: 'Геолокація',
    desc: 'Запроси expo-location і покажи точність на карті.',
    chip: 'Sensors',
    chipColor: '#f59e0b',
  },
  {
    id: 'module-3',
    title: 'Офлайн кеш',
    desc: 'Збережи останні доставки у AsyncStorage для швидкого старту.',
    chip: 'Storage',
    chipColor: '#2dd4bf',
  },
];

const LAST_ACTION_KEY = 'courier:last-shortcut';

export default function RoutesScreen() {
  const [geoStatus, setGeoStatus] = useState('Запитуємо координати...');
  const [recentShortcut, setRecentShortcut] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        const saved = await AsyncStorage.getItem(LAST_ACTION_KEY);
        if (saved && isMounted) {
          setRecentShortcut(saved);
        }
      } catch (error) {
        console.warn('Не вдалося зчитати останню дію', error);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        setGeoStatus('Запитуємо дозвіл...');
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== 'granted') {
          if (isMounted) setGeoStatus('Доступ до локації відхилений');
          return;
        }

        const currentFix = await Location.getCurrentPositionAsync({});
        if (!isMounted) return;

        const { latitude, longitude, accuracy } = currentFix.coords;
        const accuracyLabel = typeof accuracy === 'number' ? accuracy.toFixed(0) : '?';
        setGeoStatus(`${latitude.toFixed(3)}, ${longitude.toFixed(3)} ${accuracyLabel}m`);
      } catch (error) {
        if (isMounted) setGeoStatus('Помилка визначення гео');
        console.warn('Помилка геолокації', error);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  const rememberShortcut = async (title: string) => {
    try {
      await Haptics.selectionAsync();
      await AsyncStorage.setItem(LAST_ACTION_KEY, title);
      setRecentShortcut(title);
    } catch (error) {
      console.warn('Не вдалося зберегти дію', error);
    }
  };

  const triggerPractice = async (moduleId: string) => {
    try {
      throw new Error('Тестова помилка запуску модуля');
    } catch (error) {
      console.warn('Не вдалося розпочати модуль', error);
      Alert.alert('Помилка', 'Не вдалося запустити модуль. Спробуйте знову.');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <View style={styles.heroLeft}>
              <Text style={styles.heroLabel}>Courier Lab</Text>
              <Text style={styles.heroTitle}>Маршрути кави в дії</Text>
              <Text style={styles.heroSubtitle}>
                Використовуй цей екран для тренувань: збір точок, пуші та перевірки інвентарю в одному місці.
              </Text>
              <View style={styles.heroStatsRow}>
                <View style={styles.statBubble}>
                  <Text style={styles.statValue}>72</Text>
                  <Text style={styles.statLabel}>Бонуси дня</Text>
                </View>
                <View style={styles.statBubble}>
                  <Text style={styles.statValue}>4.9 ★</Text>
                  <Text style={styles.statLabel}>Середня оцінка</Text>
                </View>
              </View>
            </View>
            <View style={styles.heroBadge}>
              <Ionicons name="bicycle-outline" size={30} color="#fff" />
              <Text style={styles.badgeText}>On air</Text>
            </View>
          </View>
          <View style={styles.heroFooter}>
            <View style={styles.heroMeta}>
              <Text style={styles.heroMetaLabel}>Геоточність</Text>
              <Text style={styles.heroMetaValue}>{geoStatus}</Text>
            </View>
            <View style={styles.heroMeta}>
              <Text style={styles.heroMetaLabel}>Остання дія</Text>
              <Text style={styles.heroMetaValue}>{recentShortcut ?? 'Ще не вибрано'}</Text>
            </View>
          </View>
        </View>

        <FlatList
          horizontal
          data={shortcutCards}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.actionRow}
          renderItem={({ item }) => (
            <Pressable
              style={[styles.actionCard, { borderColor: item.accent }]}
              onPress={() => rememberShortcut(item.title)}
            >
              <View style={[styles.actionIcon, { backgroundColor: item.accent }]}>
                <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={18} color="#0f172a" />
              </View>
              <Text style={styles.actionTitle}>{item.title}</Text>
              <Text style={styles.actionSubtitle}>{item.subtitle}</Text>
            </Pressable>
          )}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Активні доставки</Text>
          {activeDrops.map((drop) => (
            <View key={drop.id} style={[styles.deliveryCard, { backgroundColor: drop.color }]}>
              <View style={styles.cardHeader}>
                <Text style={styles.deliveryId}>{drop.id}</Text>
                <Text style={styles.deliveryStatus}>{drop.status}</Text>
              </View>

              <Text style={styles.deliveryCustomer}>{drop.client}</Text>
              <Text style={styles.deliveryAddress}>{drop.address}</Text>

              <View style={styles.deliveryMeta}>
                <View style={styles.metaGroup}>
                  <Ionicons name="time-outline" size={16} color="#fff" />
                  <Text style={styles.metaText}>ETA: {drop.eta}</Text>
                </View>
                <Text style={styles.metaText}>Прогрес: {(drop.progress * 100).toFixed(0)}%</Text>
              </View>

              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { flex: drop.progress }]} />
                <View style={[styles.progressEmpty, { flex: 1 - drop.progress }]} />
              </View>

              <Text style={styles.deliveryNote}>{drop.note}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>План на рейс</Text>

          <View style={styles.eventContainer}>
            {dayTimeline.map((event) => (
              <View key={event.id} style={styles.event}>
                <View style={styles.eventIcon}>
                  {event.finished ? (
                    <View style={[styles.timelineIcon, styles.timelineFinishedIcon]} />
                  ) : (
                    <Ionicons style={styles.timelineIcon} name={'ellipse-outline'} size={20} color="#e3e3e3ff" />
                  )}

                  <Ionicons name="remove" size={20} color="#e3e3e3ff" style={styles.eventLine} />
                </View>

                <View style={styles.eventText}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <Text style={styles.eventDetail}>{event.detail}</Text>
                </View>

                <Text style={styles.eventTime}>{event.time}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Міні-вправи</Text>
          {practiceModules.map((drill) => (
            <View key={drill.id} style={styles.drillCard}>
              <View style={[styles.drillChip, { backgroundColor: drill.chipColor }]}>
                <Text style={styles.drillChipText}>{drill.chip}</Text>
              </View>

              <View style={styles.drillContent}>
                <Text style={styles.drillTitle}>{drill.title}</Text>
                <Text style={styles.drillDesc}>{drill.desc}</Text>
              </View>

              <TouchableOpacity style={styles.drillAction} onPress={() => triggerPractice(drill.id)}>
                <Text style={styles.drillActionText}>Натисни, щоб розпочати прототип</Text>
                <Ionicons name="arrow-forward-outline" size={20} color="#a8aeb6ff" />
              </TouchableOpacity>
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
    backgroundColor: '#f6f8fb',
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 32,
    gap: 24,
  },
  heroCard: {
    backgroundColor: '#0f172a',
    borderRadius: 24,
    padding: 24,
    gap: 20,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  heroLeft: {
    flex: 1,
    gap: 10,
  },
  heroLabel: {
    color: '#93c5fd',
    fontSize: 14,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 32,
  },
  heroSubtitle: {
    color: '#e5e7eb',
    fontSize: 15,
  },
  heroStatsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statBubble: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    padding: 12,
    borderRadius: 16,
    minWidth: 90,
  },
  statValue: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  statLabel: {
    color: '#a5b4fc',
    fontSize: 12,
  },
  heroBadge: {
    backgroundColor: '#1f2937',
    borderRadius: 18,
    height: 72,
    width: 72,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  badgeText: {
    color: '#fff',
    fontWeight: '600',
  },
  heroFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  heroMeta: {
    flex: 1,
    backgroundColor: '#1f2937',
    borderRadius: 16,
    padding: 12,
    gap: 4,
  },
  heroMetaLabel: {
    color: '#93c5fd',
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  heroMetaValue: {
    color: '#e0f2fe',
    fontWeight: '600',
  },
  actionRow: {
    gap: 12,
    paddingRight: 8,
  },
  actionCard: {
    width: 240,
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 2,
    gap: 8,
  },
  actionIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  actionSubtitle: {
    fontSize: 13,
    color: '#475569',
  },
  section: {
    gap: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  deliveryCard: {
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    gap: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deliveryId: {
    color: '#e0fbfc',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  deliveryStatus: {
    color: '#fde68a',
    fontWeight: '600',
  },
  deliveryCustomer: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  deliveryAddress: {
    color: '#dbeafe',
  },
  deliveryMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  metaGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    color: '#d9e3f0',
    fontSize: 13,
  },
  progressTrack: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 4,
    marginTop: 6,
    marginBottom: 6,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#67e8f9',
    borderRadius: 4,
  },
  progressEmpty: {
    height: '100%',
    backgroundColor: 'transparent',
  },
  deliveryNote: {
    fontSize: 12,
    color: '#e0f2fe',
  },
  eventContainer: {
    gap: 16,
    width: '98.5%',
    alignSelf: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
  },
  event: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  eventIcon: {
    alignItems: 'center',
    width: 24,
  },
  timelineIcon: {
    marginBottom: 4,
  },
  timelineFinishedIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#517ef9ff',
  },
  eventLine: {
    flex: 1,
    width: 2,
    backgroundColor: '#e3e3e3ff',
  },
  eventText: {
    flex: 2,
    gap: 4,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  eventDetail: {
    fontSize: 13,
    color: '#64748b',
  },
  eventTime: {
    fontSize: 12,
    color: '#94a3b8',
  },
  drillCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    gap: 12,
  },
  drillChip: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  drillChipText: {
    color: '#0f172a',
    fontSize: 12,
    fontWeight: '600',
  },
  drillContent: {
    gap: 4,
  },
  drillTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  drillDesc: {
    fontSize: 13,
    color: '#475569',
  },
  drillAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  drillActionText: {
    color: '#afb8c5ff',
    fontWeight: '600',
  },
});
