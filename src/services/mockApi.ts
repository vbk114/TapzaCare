import { Booking, Doctor, LayoutConfig, Prescription, Slot } from "../types";
import { normalConfig, festivalConfig } from "../data/configs";
import { doctors, prescriptions, makeSlots } from "../data/mockData";
let festival = false,
  latency = 450,
  shouldFail = false,
  taken = new Set<string>();
const wait = () => new Promise<void>((r) => setTimeout(r, latency));
const maybeFail = () => {
  if (shouldFail)
    throw new Error("The network is taking a break. Please try again.");
};
export const mockApi = {
  setFestival: (v: boolean) => {
    festival = v;
  },
  setLatency: (v: number) => {
    latency = v;
  },
  setFailure: (v: boolean) => {
    shouldFail = v;
  },
  async getConfig(): Promise<LayoutConfig> {
    await wait();
    maybeFail();
    return JSON.parse(JSON.stringify(festival ? festivalConfig : normalConfig));
  },
  async getDoctors(): Promise<Doctor[]> {
    await wait();
    maybeFail();
    return doctors;
  },
  async getSlots(doctorId: string, date: string): Promise<Slot[]> {
    await wait();
    maybeFail();
    return makeSlots(doctorId, date).map((s) => ({
      ...s,
      available: s.available && !taken.has(s.id),
    }));
  },
  async createBooking(input: {
    doctorId: string;
    slotId: string;
  }): Promise<Booking> {
    await wait();
    maybeFail();
    if (taken.has(input.slotId)) {
      const e = new Error("This slot was just booked. Please choose another.");
      (e as Error & { status?: number }).status = 409;
      throw e;
    }
    taken.add(input.slotId);
    return {
      id: `bk-${Date.now()}`,
      doctorId: input.doctorId,
      slotId: input.slotId,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };
  },
  async getPrescriptions(): Promise<Prescription[]> {
    await wait();
    maybeFail();
    return prescriptions;
  },
};
