// "use client";

// import { create } from "zustand";
// import { persist } from "zustand/middleware";

// export const useAuthStore = create(
//   persist(
//     (set) => ({
//       user: null,
//       token: null,
//       hasHydrated: false,

//       setAuth: (user, token) => set({ user, token }),
//       logout: () => set({ user: null, token: null }),

//       setHasHydrated: (state) => set({ hasHydrated: state }),
//     }),
//     {
//       name: "auth-storage",
//       onRehydrateStorage: () => (state) => {
//         state?.setHasHydrated(true);
//       },
//     }
//   )
// );




"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      hasHydrated: false,

      setAuth: (user, token) =>
        set({ user, token }),

      logout: () =>
        set({ user: null, token: null }),

      setHasHydrated: (state) =>
        set({ hasHydrated: state }),
    }),
    {
      name: "auth-storage",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);