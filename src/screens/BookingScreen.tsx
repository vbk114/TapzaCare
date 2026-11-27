
import React, { useEffect, useMemo, useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';

import {
  useRoute,
  useNavigation,
  RouteProp,
} from '@react-navigation/native';

import { Screen } from '../components/Screen';
import { useApp } from '../state/AppContext';
import { doctors } from '../data/mockData';
import { mockApi } from '../services/mockApi';

import { Doctor, Slot } from '../types';
import { RootStackParamList } from '../navigation/RootNavigator';

// Convert a date to local YYYY-MM-DD format.
const formatDateKey = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export function BookingScreen() {
  const route =
    useRoute<RouteProp<RootStackParamList, 'Booking'>>();

  const nav = useNavigation();

  const { tokens, addBooking } = useApp();

  // Doctor selection
  const [doctor, setDoctor] = useState<Doctor>(
    doctors.find(
      (d) => d.id === route.params?.doctorId
    ) ?? doctors[0]
  );

  // Date selection
  const [date, setDate] = useState(new Date());

  // Available slots
  const [slots, setSlots] = useState<Slot[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Selected slot
  const [selected, setSelected] = useState<Slot | null>(
    null
  );

  // Bottom sheet
  const [sheet, setSheet] = useState(false);

  // Booking states
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const dateKey = formatDateKey(date);

  // Generate the next seven days.
  const days = useMemo(() => {
    return Array.from({ length: 7 }, (_, index) => {
      const d = new Date();

      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() + index);

      return d;
    });
  }, []);

  // Load available slots.
  const load = async () => {
    setLoading(true);
    setError('');

    setSelected(null);

    try {
      const result = await mockApi.getSlots(
        doctor.id,
        dateKey
      );

      setSlots(result);
    } catch (e) {
      setSlots([]);

      setError(
        e instanceof Error
          ? e.message
          : 'Could not load available slots'
      );
    } finally {
      setLoading(false);
    }
  };

  // Reload slots whenever doctor or date changes.
  useEffect(() => {
    void load();
  }, [doctor.id, dateKey]);

  // Confirm booking.
  const confirm = async () => {
    if (!selected || submitting) {
      return;
    }

    const selectedSlot = selected;

    // Prevent selecting an unavailable slot.
    if (!selectedSlot.available) {
      Alert.alert(
        'Slot unavailable',
        'Please choose another time slot.'
      );

      return;
    }

    setSubmitting(true);
    setSheet(false);

    // Show success screen immediately for an optimistic UI.
    setSuccess(true);

    try {
      const booking = await mockApi.createBooking({
        doctorId: doctor.id,
        slotId: selectedSlot.id,
      });

      // Save the confirmed booking in application state.
      addBooking(booking);
    } catch (e) {
      // Roll back the optimistic success screen.
      setSuccess(false);

      Alert.alert(
        'Booking not confirmed',
        e instanceof Error
          ? e.message
          : 'Something went wrong. Please try again.',
        [
          {
            text: 'Choose another slot',
            onPress: () => {
              setSelected(null);
              void load();
            },
          },
        ]
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Success screen.
  if (success) {
    return (
      <View
        style={[
          styles.center,
          { backgroundColor: tokens.background },
        ]}
      >
        <Text style={styles.successEmoji}>🎉</Text>

        <Text
          style={[
            styles.successTitle,
            { color: tokens.textPrimary },
          ]}
        >
          You’re booked!
        </Text>

        <Text
          style={[
            styles.successDescription,
            { color: tokens.textSecondary },
          ]}
        >
          Your appointment with {doctor.name} is confirmed.
        </Text>

        {submitting && (
          <ActivityIndicator
            color={tokens.primary}
            style={{ marginTop: 20 }}
          />
        )}

        <TouchableOpacity
          disabled={submitting}
          accessibilityRole="button"
          onPress={() => nav.goBack()}
          style={[
            styles.primary,
            {
              backgroundColor: tokens.primary,
              marginTop: 26,
              opacity: submitting ? 0.6 : 1,
            },
          ]}
        >
          <Text
            style={{
              color: tokens.surface,
              fontWeight: '800',
            }}
          >
            Done
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <Screen>
      {/* Header */}
      <View style={styles.top}>
        <Text
          style={[
            styles.title,
            { color: tokens.textPrimary },
          ]}
        >
          Book an appointment
        </Text>

        <Text style={{ color: tokens.textSecondary }}>
          Choose a doctor and a time that works for you.
        </Text>
      </View>

      {/* Doctor selection */}
      <Text
        style={[
          styles.label,
          { color: tokens.textPrimary },
        ]}
      >
        Select doctor
      </Text>

      {doctors.map((d) => {
        const active = doctor.id === d.id;

        return (
          <TouchableOpacity
            key={d.id}
            accessibilityRole="radio"
            accessibilityState={{ checked: active }}
            accessibilityLabel={`${d.name}, ${d.specialty}, ₹${d.feeInr}`}
            onPress={() => setDoctor(d)}
            style={[
              styles.doctor,
              {
                backgroundColor: tokens.surface,
                borderColor: active
                  ? tokens.primary
                  : tokens.secondary,
              },
            ]}
          >
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontWeight: '800',
                  color: tokens.textPrimary,
                }}
              >
                {d.name}
              </Text>

              <Text
                style={{
                  color: tokens.textSecondary,
                  fontSize: 13,
                }}
              >
                {d.specialty} · ₹{d.feeInr}
              </Text>
            </View>

            <Text style={{ color: tokens.primary }}>
              {active ? '🔘' : '◯'}
            </Text>
          </TouchableOpacity>
        );
      })}

      {/* Date selection */}
      <Text
        style={[
          styles.label,
          {
            color: tokens.textPrimary,
            marginTop: 20,
          },
        ]}
      >
        Choose a date
      </Text>

      <FlatList
        horizontal
        data={days}
        keyExtractor={(d) => formatDateKey(d)}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => {
          const active =
            formatDateKey(item) === dateKey;

          return (
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={item.toLocaleDateString(
                'en-IN',
                {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                }
              )}
              onPress={() => setDate(item)}
              style={[
                styles.day,
                {
                  backgroundColor: active
                    ? tokens.primary
                    : tokens.surface,
                  borderColor: tokens.secondary,
                },
              ]}
            >
              <Text
                style={{
                  color: active
                    ? tokens.surface
                    : tokens.textSecondary,
                  fontSize: 12,
                }}
              >
                {item.toLocaleDateString('en-IN', {
                  weekday: 'short',
                })}
              </Text>

              <Text
                style={{
                  color: active
                    ? tokens.surface
                    : tokens.textPrimary,
                  fontWeight: '900',
                  fontSize: 19,
                }}
              >
                {item.getDate()}
              </Text>

              <Text
                style={{
                  color: active
                    ? tokens.surface
                    : tokens.textSecondary,
                  fontSize: 11,
                }}
              >
                {item.toLocaleDateString('en-IN', {
                  month: 'short',
                })}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      {/* Available slots header */}
      <View style={styles.slotHeader}>
        <Text
          style={[
            styles.label,
            {
              color: tokens.textPrimary,
              marginTop: 0,
            },
          ]}
        >
          Available slots
        </Text>

        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => setSheet(true)}
        >
          <Text
            style={{
              color: tokens.primary,
              fontWeight: '700',
            }}
          >
            Select a time ↓
          </Text>
        </TouchableOpacity>
      </View>

      {/* Slot loading */}
      {loading ? (
        <ActivityIndicator
          color={tokens.primary}
          style={{ margin: 30 }}
        />
      ) : error ? (
        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => void load()}
          style={styles.empty}
        >
          <Text style={{ color: tokens.textPrimary }}>
            {error} · Tap to retry
          </Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.slotPreview}>
          {slots
            .filter((s) => s.available)
            .slice(0, 4)
            .map((s) => (
              <TouchableOpacity
                key={s.id}
                accessibilityRole="button"
                onPress={() => {
                  setSelected(s);
                  setSheet(true);
                }}
                style={[
                  styles.slot,
                  {
                    borderColor: tokens.primary,
                  },
                ]}
              >
                <Text
                  style={{
                    color: tokens.primary,
                    fontWeight: '700',
                  }}
                >
                  {new Date(s.startsAt).toLocaleTimeString(
                    'en-IN',
                    {
                      hour: 'numeric',
                      minute: '2-digit',
                    }
                  )}
                </Text>
              </TouchableOpacity>
            ))}
        </View>
      )}

      {/* Empty slots */}
      {!loading &&
        !error &&
        !slots.some((s) => s.available) && (
          <Text
            style={{
              color: tokens.textSecondary,
              marginTop: 12,
            }}
          >
            No slots available on this date. Try another day.
          </Text>
        )}

      {/* Time selection bottom sheet */}
      <Modal
        visible={sheet}
        transparent
        animationType="slide"
        onRequestClose={() => setSheet(false)}
      >
        <Pressable
          style={[
            styles.scrim,
            { backgroundColor: tokens.textPrimary },
          ]}
          onPress={() => setSheet(false)}
        >
          <Pressable
            style={[
              styles.sheet,
              { backgroundColor: tokens.surface },
            ]}
            onPress={() => {}}
          >
            <View
              style={[
                styles.handle,
                { backgroundColor: tokens.secondary },
              ]}
            />

            <Text
              style={[
                styles.title,
                { color: tokens.textPrimary },
              ]}
            >
              Choose your time
            </Text>

            <Text
              style={{
                color: tokens.textSecondary,
                marginBottom: 18,
              }}
            >
              {doctor.name} ·{' '}
              {date.toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
              })}
            </Text>

            {/* Available time slots */}
            <View style={styles.slotGrid}>
              {slots
                .filter((s) => s.available)
                .map((s) => {
                  const active = selected?.id === s.id;

                  return (
                    <TouchableOpacity
                      key={s.id}
                      accessibilityRole="radio"
                      accessibilityState={{
                        checked: active,
                      }}
                      onPress={() => setSelected(s)}
                      style={[
                        styles.slot,
                        {
                          borderColor: active
                            ? tokens.primary
                            : tokens.secondary,
                          backgroundColor: active
                            ? tokens.secondary
                            : tokens.surface,
                        },
                      ]}
                    >
                      <Text
                        style={{
                          color: tokens.textPrimary,
                          fontWeight: '700',
                        }}
                      >
                        {new Date(
                          s.startsAt
                        ).toLocaleTimeString('en-IN', {
                          hour: 'numeric',
                          minute: '2-digit',
                        })}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
            </View>

            {/* Confirm booking */}
            <TouchableOpacity
              disabled={!selected || submitting}
              accessibilityRole="button"
              onPress={() => void confirm()}
              style={[
                styles.primary,
                {
                  backgroundColor: tokens.primary,
                  opacity:
                    selected && !submitting ? 1 : 0.5,
                },
              ]}
            >
              {submitting ? (
                <ActivityIndicator
                  color={tokens.surface}
                />
              ) : (
                <Text
                  style={{
                    color: tokens.surface,
                    fontWeight: '900',
                  }}
                >
                  Confirm · ₹{doctor.feeInr}
                </Text>
              )}
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </Screen>
  );
}

// Styles
const styles = StyleSheet.create({
  top: {
    paddingTop: 20,
    marginBottom: 22,
  },

  title: {
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 6,
  },

  label: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 10,
    marginTop: 8,
  },

  doctor: {
    borderWidth: 1.5,
    borderRadius: 15,
    padding: 15,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 60,
  },

  day: {
    width: 64,
    height: 82,
    borderWidth: 1,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
    gap: 3,
  },

  slotHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 10,
  },

  slotPreview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },

  slot: {
    borderWidth: 1.2,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minWidth: 100,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },

  empty: {
    padding: 20,
    alignItems: 'center',
  },

  scrim: {
    flex: 1,
    justifyContent: 'flex-end',
    opacity: 0.96,
  },

  sheet: {
    padding: 22,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingBottom: 34,
  },

  handle: {
    width: 42,
    height: 5,
    borderRadius: 5,
    alignSelf: 'center',
    marginBottom: 20,
  },

  slotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 22,
  },

  primary: {
    borderRadius: 15,
    padding: 16,
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },

  successEmoji: {
    fontSize: 64,
  },

  successTitle: {
    fontSize: 25,
    fontWeight: '900',
    marginTop: 16,
  },

  successDescription: {
    marginTop: 8,
    textAlign: 'center',
  },
});
