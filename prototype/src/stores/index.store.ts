import { create } from 'zustand';

interface PageState {
  currentScene: number;
  isEnvelopeOpen: boolean;
  passcode: string;
  passcodeError: boolean;
  activeModal: 'photos' | 'cake' | 'letter' | null;
  candlesLit: [boolean, boolean, boolean, boolean, boolean];
  
  // Actions
  nextScene: () => void;
  openEnvelope: () => void;
  appendPasscode: (digit: string) => void;
  deletePasscode: () => void;
  triggerPasscodeError: () => void;
  openModal: (modal: 'photos' | 'cake' | 'letter') => void;
  closeModal: () => void;
  blowCandle: (index: number) => void;
  blowAllCandles: () => void;
  resetState: () => void;
}

export const usePageStore = create<PageState>((set) => ({
  currentScene: 1,
  isEnvelopeOpen: false,
  passcode: '',
  passcodeError: false,
  activeModal: null,
  candlesLit: [true, true, true, true, true],

  nextScene: () => set((state) => ({ currentScene: Math.min(state.currentScene + 1, 4) })),
  openEnvelope: () => set({ isEnvelopeOpen: true }),
  appendPasscode: (digit) => set((state) => ({ 
    passcode: state.passcode.length < 4 ? state.passcode + digit : state.passcode,
    passcodeError: false 
  })),
  deletePasscode: () => set((state) => ({ 
    passcode: state.passcode.slice(0, -1),
    passcodeError: false 
  })),
  triggerPasscodeError: () => {
    set({ passcodeError: true });
    setTimeout(() => set({ passcode: '', passcodeError: false }), 1000);
  },
  openModal: (modal) => set({ activeModal: modal }),
  closeModal: () => set({ activeModal: null }),
  blowCandle: (index) => set((state) => {
    const newCandles = [...state.candlesLit] as [boolean, boolean, boolean, boolean, boolean];
    newCandles[index] = false;
    return { candlesLit: newCandles };
  }),
  blowAllCandles: () => set({ candlesLit: [false, false, false, false, false] }),
  resetState: () => set({ 
    currentScene: 1, 
    isEnvelopeOpen: false, 
    passcode: '', 
    passcodeError: false, 
    activeModal: null, 
    candlesLit: [true, true, true, true, true] 
  }),
}));