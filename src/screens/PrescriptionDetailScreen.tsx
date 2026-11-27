import React from "react";
import { Text, View, TouchableOpacity, StyleSheet } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { Screen } from "../components/Screen";
import { useApp } from "../state/AppContext";
import { prescriptions } from "../data/mockData";
import { RootStackParamList } from "../navigation/RootNavigator";
const labels = { morning: "Morning", afternoon: "Afternoon", night: "Night" };
export function PrescriptionDetailScreen() {
  const route = useRoute<RouteProp<RootStackParamList, "PrescriptionDetail">>();
  const rx =
    prescriptions.find((p) => p.id === route.params.prescriptionId) ??
    prescriptions[0];
  const { tokens, doses, toggleDose } = useApp();
  return (
    <Screen>
      <Text style={[styles.title, { color: tokens.textPrimary }]}>
        Medicine schedule
      </Text>
      <Text style={{ color: tokens.textSecondary, marginBottom: 20 }}>
        {rx.doctorName} · {rx.clinicName}
      </Text>
      {rx.medicines.map((m) => (
        <View
          key={m.id}
          style={[styles.card, { backgroundColor: tokens.surface }]}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "900",
              color: tokens.textPrimary,
            }}
          >
            {m.name}
          </Text>
          <Text style={{ color: tokens.textSecondary, marginTop: 4 }}>
            {m.dose} · {m.days} days
          </Text>
          {m.timing.map((t) => {
            const id = `${m.id}-${t}`;
            return (
              <TouchableOpacity
                key={id}
                onPress={() => toggleDose(id)}
                style={[styles.dose, { borderColor: tokens.secondary }]}
              >
                <View>
                  <Text
                    style={{ fontWeight: "800", color: tokens.textPrimary }}
                  >
                    {labels[t]}
                  </Text>
                  <Text style={{ fontSize: 12, color: tokens.textSecondary }}>
                    Scheduled dose
                  </Text>
                </View>
                <View
                  style={[
                    styles.check,
                    {
                      backgroundColor: doses[id]
                        ? tokens.primary
                        : tokens.surface,
                      borderColor: tokens.primary,
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: doses[id] ? "#fff" : tokens.primary,
                      fontWeight: "900",
                    }}
                  >
                    {doses[id] ? "✓" : "+"}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </Screen>
  );
}
const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: "900", paddingTop: 20, marginBottom: 6 },
  card: { borderRadius: 18, padding: 16, marginBottom: 13 },
  dose: {
    borderTopWidth: 1,
    marginTop: 12,
    paddingTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  check: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
});
