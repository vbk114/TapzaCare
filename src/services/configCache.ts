import AsyncStorage from "@react-native-async-storage/async-storage";
import { LayoutConfig } from "../types";
const KEY = "tapza:last-good-config";
export const configCache = {
  async save(config: LayoutConfig) {
    try {
      await AsyncStorage.setItem(KEY, JSON.stringify(config));
    } catch {}
  },
  async load(): Promise<LayoutConfig | null> {
    try {
      const raw = await AsyncStorage.getItem(KEY);
      return raw ? (JSON.parse(raw) as LayoutConfig) : null;
    } catch {
      return null;
    }
  },
};
