export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: "Activo" | "Inactivo" | "Prospecto";
  city: string;
  lastService: string;
  openRequests: number;
}
