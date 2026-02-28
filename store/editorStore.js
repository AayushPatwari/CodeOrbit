// import { create } from "zustand";

// export const useEditorStore = create((set) => ({
//   code: "// Start coding...",
//   language: "javascript",

//   setCode: (code) => set({ code }),
//   setLanguage: (language) => set({ language }),
// }));

import { create } from "zustand";

export const useEditorStore = create((set) => ({
  code: "// Start coding...",
  language: "javascript",
  lastError: "",

  setCode: (code) => set({ code }),
  setLanguage: (language) => set({ language }),
  setLastError: (error) => set({ lastError: error }),
}));