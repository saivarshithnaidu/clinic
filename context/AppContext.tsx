"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// Types
export type Role = "patient" | "doctor" | "admin" | null;

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Appointment {
  id: string;
  userId: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: "Confirmed" | "Pending" | "Cancelled";
  type: "In-Clinic" | "Video";
}

export interface MedicalRecord {
  id: string;
  userId: string;
  type: "Report" | "Prescription";
  title: string;
  date: string;
  doctor: string;
  details: string;
}

interface AppContextType {
  user: User | null;
  appointments: Appointment[];
  records: MedicalRecord[];
  login: (email: string, role: Role) => void;
  logout: () => void;
  bookAppointment: (appointment: Omit<Appointment, "id" | "userId" | "status">) => void;
  cancelAppointment: (id: string) => void;
  addRecord: (record: Omit<MedicalRecord, "id" | "userId">) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [records, setRecords] = useState<MedicalRecord[]>([]);

  // Initialize from LocalStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("aurelia_user");
    const storedAppointments = localStorage.getItem("aurelia_appointments");
    const storedRecords = localStorage.getItem("aurelia_records");

    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedAppointments) setAppointments(JSON.parse(storedAppointments));
    if (storedRecords) setRecords(JSON.parse(storedRecords));
  }, []);

  // Persist to LocalStorage
  useEffect(() => {
    if (user) localStorage.setItem("aurelia_user", JSON.stringify(user));
    else localStorage.removeItem("aurelia_user");
  }, [user]);

  useEffect(() => {
    localStorage.setItem("aurelia_appointments", JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem("aurelia_records", JSON.stringify(records));
  }, [records]);

  const login = (email: string, role: Role) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: email.split("@")[0],
      email,
      role,
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const bookAppointment = (details: Omit<Appointment, "id" | "userId" | "status">) => {
    if (!user) return;
    const newAppointment: Appointment = {
      ...details,
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      status: "Confirmed",
    };
    setAppointments((prev) => [newAppointment, ...prev]);
  };

  const cancelAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  const addRecord = (details: Omit<MedicalRecord, "id" | "userId">) => {
    if (!user) return;
    const newRecord: MedicalRecord = {
      ...details,
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
    };
    setRecords((prev) => [newRecord, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        appointments,
        records,
        login,
        logout,
        bookAppointment,
        cancelAppointment,
        addRecord,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
