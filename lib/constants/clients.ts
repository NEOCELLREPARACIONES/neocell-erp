import type { Client } from "@/types/client";

export const clientStatuses = ["Activo", "Inactivo", "Prospecto"] as const;

export const clientCities = ["Buenos Aires", "Córdoba", "Rosario", "Mendoza"] as const;

export const clientsData: Client[] = [
  {
    id: "cli_01",
    name: "Martín López",
    company: "Taller MotorPro",
    email: "martin@motorpro.com",
    phone: "+54 9 11 2345 6789",
    status: "Activo",
    city: "Buenos Aires",
    lastService: "12 jun 2026",
    openRequests: 3,
  },
  {
    id: "cli_02",
    name: "Lucía Fernández",
    company: "Soluciones Nitro",
    email: "lucia@nitro.com.ar",
    phone: "+54 9 351 765 4321",
    status: "Prospecto",
    city: "Córdoba",
    lastService: "30 may 2026",
    openRequests: 1,
  },
  {
    id: "cli_03",
    name: "Diego Martínez",
    company: "AutoTrack SRL",
    email: "diego@autotrack.com",
    phone: "+54 9 341 998 7654",
    status: "Activo",
    city: "Rosario",
    lastService: "05 jun 2026",
    openRequests: 2,
  },
  {
    id: "cli_04",
    name: "Clara Gómez",
    company: "Repuestos Alfa",
    email: "clara@alfa.com.ar",
    phone: "+54 9 261 455 3322",
    status: "Inactivo",
    city: "Mendoza",
    lastService: "18 abr 2026",
    openRequests: 0,
  },
  {
    id: "cli_05",
    name: "Federico Rojas",
    company: "Técnica Plus",
    email: "federico@tecnicaplus.com",
    phone: "+54 9 11 8765 4321",
    status: "Activo",
    city: "Buenos Aires",
    lastService: "08 jun 2026",
    openRequests: 4,
  },
];
