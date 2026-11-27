import React from "react";
import { Text, View, TouchableOpacity, Switch, StyleSheet } from "react-native";
import { Screen } from "../components/Screen";
import { useApp } from "../state/AppContext";
export function ProfileScreen() {
  const {
    tokens,
    festival,
    setFestival,
    failure,
    setFailure,
    latency,
    setLatency,
    language,
    setLanguage,
    refreshConfig,
  } = useApp();
  return (
    <Screen>
      <Text style={[styles.title, { color: tokens.textPrimary }]}>
        Your settings
      </Text>
      <Text style={{ color: tokens.textSecondary, marginBottom: 20 }}>
        Manage your experience and demo controls.
      </Text>
      <View style={[styles.card, { backgroundColor: tokens.surface }]}>
        <Text style={[styles.heading, { color: tokens.textPrimary }]}>
          Appearance & language
        </Text>
        <Row
          label="Festival home (Diwali)"
          value={festival}
          onChange={setFestival}
        />
        <View style={styles.rule} />
        <Text
          style={{
            color: tokens.textPrimary,
            fontWeight: "700",
            marginBottom: 10,
          }}
        >
          App language
        </Text>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {(["en", "hi", "te"] as const).map((l) => (
            <TouchableOpacity
              key={l}
              onPress={() => setLanguage(l)}
              style={[
                styles.lang,
                {
                  backgroundColor:
                    language === l ? tokens.primary : tokens.secondary,
                },
              ]}
            >
              <Text
                style={{
                  color: language === l ? "#fff" : tokens.textPrimary,
                  fontWeight: "800",
                }}
              >
                {l === "en" ? "English" : l === "hi" ? "हिन्दी" : "తెలుగు"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View style={[styles.card, { backgroundColor: tokens.surface }]}>
        <Text style={[styles.heading, { color: tokens.textPrimary }]}>
          Demo network controls
        </Text>
        <Row label="Force API failures" value={failure} onChange={setFailure} />
        <View style={styles.rule} />
        <Text style={{ color: tokens.textPrimary, fontWeight: "700" }}>
          Network latency · {latency} ms
        </Text>
        <View style={{ flexDirection: "row", gap: 8, marginTop: 12 }}>
          {[0, 450, 1800].map((v) => (
            <TouchableOpacity
              key={v}
              onPress={() => setLatency(v)}
              style={[
                styles.lang,
                {
                  backgroundColor:
                    latency === v ? tokens.primary : tokens.secondary,
                },
              ]}
            >
              <Text
                style={{
                  color: latency === v ? "#fff" : tokens.textPrimary,
                  fontWeight: "700",
                }}
              >
                {v === 0 ? "Fast" : v === 450 ? "Normal" : "Slow"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity onPress={refreshConfig} style={{ marginTop: 18 }}>
          <Text style={{ color: tokens.primary, fontWeight: "800" }}>
            ↻ Refresh remote config
          </Text>
        </TouchableOpacity>
      </View>
      <Text
        style={{
          color: tokens.textSecondary,
          fontSize: 12,
          textAlign: "center",
        }}
      >
        Tapza Care · Assignment demo build 1.0
      </Text>
    </Screen>
  );
}
function Row({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  const { tokens } = useApp();
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Text style={{ color: tokens.textPrimary, fontWeight: "700", flex: 1 }}>
        {label}
      </Text>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ true: tokens.primary }}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  title: { fontSize: 25, fontWeight: "900", paddingTop: 20, marginBottom: 6 },
  card: { padding: 17, borderRadius: 18, marginBottom: 14 },
  heading: { fontSize: 17, fontWeight: "900", marginBottom: 16 },
  rule: { height: 1, backgroundColor: "#E8EFED", marginVertical: 14 },
  lang: { paddingVertical: 10, paddingHorizontal: 13, borderRadius: 12 },
});
