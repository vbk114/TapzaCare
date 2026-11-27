
import React, { useRef } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  RefreshControl,
  StyleSheet,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { Screen } from "../components/Screen";
import { SectionRenderer } from "../components/SectionRenderer";
import { useApp } from "../state/AppContext";

import { RootStackParamList } from "../navigation/RootNavigator";

type HomeScreenNavigationProp =
  NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const {
    config,
    tokens,
    festival,
    setFestival,
    loadingConfig,
    configError,
    refreshConfig,
  } = useApp();

  const nav = useNavigation<HomeScreenNavigationProp>();

  const scrollY = useRef(new Animated.Value(0)).current;

  const headerHeight = scrollY.interpolate({
    inputRange: [0, 80],
    outputRange: [92, 62],
    extrapolate: "clamp",
  });

  const handleBook = (doctor?: { id: string }) => {
    nav.navigate("Booking", {
      doctorId: doctor?.id,
    });
  };

  const handlePrescriptions = () => {
    nav.navigate("Tabs", {
      screen: "Prescriptions",
    });
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: tokens.background,
      }}
    >
      <Animated.View
        style={[
          styles.header,
          {
            height: headerHeight,
            backgroundColor: tokens.surface,
          },
        ]}
      >
        <View>
          <Text
            style={{
              fontSize: 12,
              color: tokens.textSecondary,
            }}
          >
            HYDERABAD ⌄
          </Text>

          <Text
            style={{
              fontWeight: "900",
              fontSize: 19,
              color: tokens.textPrimary,
            }}
          >
            Tapza Care
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => setFestival(!festival)}
          style={[
            styles.switch,
            { backgroundColor: tokens.secondary },
          ]}
        >
          <Text
            style={{
              fontWeight: "700",
              color: tokens.primary,
            }}
          >
            {festival ? "✨ Diwali" : "☀️ Everyday"}
          </Text>
        </TouchableOpacity>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [
            {
              nativeEvent: {
                contentOffset: {
                  y: scrollY,
                },
              },
            },
          ],
          {
            useNativeDriver: false,
          }
        )}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={loadingConfig}
            onRefresh={refreshConfig}
            tintColor={tokens.primary}
          />
        }
      >
        {configError && (
          <TouchableOpacity
            onPress={refreshConfig}
            style={{
              padding: 12,
              backgroundColor: tokens.secondary,
              margin: 14,
              borderRadius: 12,
            }}
          >
            <Text style={{ color: tokens.textPrimary }}>
              Showing your saved home. {configError} · Tap to retry
            </Text>
          </TouchableOpacity>
        )}

        {config.sections.map((section) => (
          <SectionRenderer
            key={section.id}
            section={section}
            onBook={handleBook}
            onPrescriptions={handlePrescriptions}
          />
        ))}

        <View style={{ height: 20 }} />
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 2,
  },

  switch: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 20,
  },
});
