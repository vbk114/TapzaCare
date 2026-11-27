import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Screen } from "../components/Screen";
import { useApp } from "../state/AppContext";
import { mockApi } from "../services/mockApi";
import { Prescription } from "../types";
export function PrescriptionsScreen() {
  const { tokens } = useApp();
  const nav = useNavigation<any>();
  const [data, setData] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = async () => {
    setLoading(true);
    setError("");
    try {
      setData(await mockApi.getPrescriptions());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to load prescriptions");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    void load();
  }, []);
  return (
    <Screen>
      <View style={{ paddingTop: 20, marginBottom: 20 }}>
        <Text style={[styles.title, { color: tokens.textPrimary }]}>
          Prescriptions
        </Text>
        <Text style={{ color: tokens.textSecondary }}>
          Your doctor’s advice, always within reach.
        </Text>
      </View>
      {loading ? (
        <View style={{ gap: 12 }}>
          {[1, 2].map((x) => (
            <View
              key={x}
              style={[styles.skeleton, { backgroundColor: tokens.secondary }]}
            />
          ))}
        </View>
      ) : error ? (
        <TouchableOpacity onPress={load} style={styles.empty}>
          <Text style={{ color: tokens.textPrimary }}>
            {error} · Tap to retry
          </Text>
        </TouchableOpacity>
      ) : data.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ fontSize: 34 }}>📄</Text>
          <Text
            style={{
              fontWeight: "800",
              color: tokens.textPrimary,
              marginTop: 10,
            }}
          >
            No prescriptions yet
          </Text>
          <Text style={{ color: tokens.textSecondary, marginTop: 5 }}>
            Your clinic prescriptions will appear here.
          </Text>
        </View>
      ) : (
        data.map((rx) => (
          <TouchableOpacity
            key={rx.id}
            onPress={() =>
              nav.navigate("PrescriptionDetail", { prescriptionId: rx.id })
            }
            style={[styles.card, { backgroundColor: tokens.surface }]}
          >
            <View style={styles.row}>
              <View
                style={[styles.icon, { backgroundColor: tokens.secondary }]}
              >
                <Text style={{ fontSize: 23 }}>🩺</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontWeight: "900",
                    color: tokens.textPrimary,
                    fontSize: 16,
                  }}
                >
                  {rx.doctorName}
                </Text>
                <Text
                  style={{
                    color: tokens.textSecondary,
                    fontSize: 13,
                    marginTop: 4,
                  }}
                >
                  {rx.clinicName}
                </Text>
              </View>
              <Text style={{ color: tokens.primary, fontWeight: "800" }}>
                ›
              </Text>
            </View>
            <View style={[styles.footer, { borderTopColor: tokens.secondary }]}>
              <Text style={{ color: tokens.textSecondary, fontSize: 12 }}>
                Issued{" "}
                {new Date(rx.issuedAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </Text>
              <Text style={{ color: tokens.primary, fontWeight: "800" }}>
                {rx.medicines.length} medicines
              </Text>
            </View>
          </TouchableOpacity>
        ))
      )}
    </Screen>
  );
}
const styles = StyleSheet.create({
  title: { fontSize: 25, fontWeight: "900", marginBottom: 6 },
  card: { borderRadius: 18, padding: 16, marginBottom: 13 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  footer: {
    borderTopWidth: 1,
    marginTop: 15,
    paddingTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  skeleton: { height: 130, borderRadius: 18 },
  empty: {
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
    marginTop: 40,
  },
});
