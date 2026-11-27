import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { LayoutConfig, DoseStatus, Booking } from "../types";
import { mockApi } from "../services/mockApi";
import { configCache } from "../services/configCache";
import { isLayoutConfig } from "../services/configValidation";
import { normalConfig } from "../data/configs";
import { createTokens, Tokens } from "../theme/tokens";
type ContextValue = {
  config: LayoutConfig;
  tokens: Tokens;
  loadingConfig: boolean;
  configError: string | null;
  refreshConfig: () => Promise<void>;
  festival: boolean;
  setFestival: (v: boolean) => void;
  failure: boolean;
  setFailure: (v: boolean) => void;
  latency: number;
  setLatency: (v: number) => void;
  doses: DoseStatus;
  toggleDose: (id: string) => void;
  bookings: Booking[];
  addBooking: (b: Booking) => void;
  language: "en" | "hi" | "te";
  setLanguage: (v: "en" | "hi" | "te") => void;
};
const C = createContext<ContextValue | null>(null);
export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [config, setConfig] = useState(normalConfig),
    [loadingConfig, setLoading] = useState(true),
    [configError, setConfigError] = useState<string | null>(null),
    [festival, setFestivalState] = useState(false),
    [failure, setFailureState] = useState(false),
    [latency, setLatencyState] = useState(450),
    [doses, setDoses] = useState<DoseStatus>({}),
    [bookings, setBookings] = useState<Booking[]>([]),
    [language, setLanguage] = useState<"en" | "hi" | "te">("en");
  const setFestival = (v: boolean) => {
    setFestivalState(v);
    mockApi.setFestival(v);
    void refreshConfig();
  };
  const setFailure = (v: boolean) => {
    setFailureState(v);
    mockApi.setFailure(v);
  };
  const setLatency = (v: number) => {
    setLatencyState(v);
    mockApi.setLatency(v);
  };
  const refreshConfig = useCallback(async () => {
    setLoading(true);
    setConfigError(null);
    try {
      const next = await mockApi.getConfig();
      if (!isLayoutConfig(next))
        throw new Error("The home layout could not be understood.");
      setConfig(next);
      await configCache.save(next);
    } catch (e) {
      const cached = await configCache.load();
      if (cached) setConfig(cached);
      setConfigError(
        e instanceof Error ? e.message : "Unable to load the latest home.",
      );
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    void refreshConfig();
  }, [refreshConfig]);
  const value = useMemo(
    () => ({
      config,
      tokens: createTokens(config.theme),
      loadingConfig,
      configError,
      refreshConfig,
      festival,
      setFestival,
      failure,
      setFailure,
      latency,
      setLatency,
      doses,
      toggleDose: (id: string) => setDoses((p) => ({ ...p, [id]: !p[id] })),
      bookings,
      addBooking: (b: Booking) =>
        setBookings((p) => {
          const index = p.findIndex(
            (x) => x.doctorId === b.doctorId && x.slotId === b.slotId,
          );
          if (index < 0) return [b, ...p];
          const next = [...p];
          next[index] = b;
          return next;
        }),
      language,
      setLanguage,
    }),
    [
      config,
      loadingConfig,
      configError,
      refreshConfig,
      festival,
      failure,
      latency,
      doses,
      bookings,
      language,
    ],
  );
  return <C.Provider value={value}>{children}</C.Provider>;
};
export const useApp = () => {
  const v = useContext(C);
  if (!v) throw new Error("useApp must be used inside AppProvider");
  return v;
};
