import { Doctor, Prescription, Slot } from "../types";
export const doctors: Doctor[] = [
  {
    id: "d1",
    name: "Dr. Ananya Rao",
    specialty: "General Physician",
    photoUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
    feeInr: 500,
    languages: ["English", "Telugu", "Hindi"],
    clinic: "Tapza Care Clinic · Madhapur, Hyderabad",
  },
  {
    id: "d2",
    name: "Dr. Arjun Reddy",
    specialty: "Cardiologist",
    photoUrl:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400",
    feeInr: 800,
    languages: ["English", "Telugu"],
    clinic: "Tapza Care Clinic · Kondapur, Hyderabad",
  },
  {
    id: "d3",
    name: "Dr. Meera Shah",
    specialty: "Paediatrician",
    photoUrl:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400",
    feeInr: 600,
    languages: ["English", "Hindi", "Telugu"],
    clinic: "Little Steps Clinic · Gachibowli, Hyderabad",
  },
];
export const prescriptions: Prescription[] = [
  {
    id: "rx-1024",
    issuedAt: "2026-11-20",
    doctorName: "Dr. Ananya Rao",
    clinicName: "Tapza Care Clinic, Hyderabad",
    medicines: [
      {
        id: "m1",
        name: "Paracetamol 500 mg",
        dose: "1 tablet after food",
        days: 3,
        timing: ["morning", "night"],
      },
      {
        id: "m2",
        name: "Vitamin D3",
        dose: "1 capsule",
        days: 30,
        timing: ["afternoon"],
      },
      {
        id: "m3",
        name: "Cetirizine 10 mg",
        dose: "1 tablet",
        days: 5,
        timing: ["night"],
      },
    ],
  },
  {
    id: "rx-1018",
    issuedAt: "2026-11-12",
    doctorName: "Dr. Arjun Reddy",
    clinicName: "Tapza Care Clinic, Hyderabad",
    medicines: [
      {
        id: "m4",
        name: "Amlodipine 5 mg",
        dose: "1 tablet",
        days: 30,
        timing: ["morning"],
      },
      {
        id: "m5",
        name: "Atorvastatin 10 mg",
        dose: "1 tablet after dinner",
        days: 30,
        timing: ["night"],
      },
    ],
  },
];
export const makeSlots = (doctorId: string, date: string): Slot[] =>
  Array.from({ length: 8 }, (_, i) => {
    const hour = 9 + Math.floor(i / 2),
      minute = i % 2 ? 30 : 0;
    const start = new Date(
      `${date}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`,
    );
    const end = new Date(start.getTime() + 30 * 60000);
    return {
      id: `${doctorId}-${date}-${i}`,
      doctorId,
      startsAt: start.toISOString(),
      endsAt: end.toISOString(),
      available: i !== 3 && i !== 6,
    };
  });
