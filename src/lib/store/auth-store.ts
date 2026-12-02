"use client";

import { create } from "zustand";

import { setAccessToken } from "@/lib/api/mycart-client";

interface AuthState {
  token: string | null;
  setToken: (token: string | null) => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  token: null,
  setToken: (token) => {
    setAccessToken(token);
    set({ token });
  },
}));
