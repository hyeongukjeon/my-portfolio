import { createContext, useContext, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';

const MotionPreferences = createContext(null);

export function MotionPreferencesProvider({ children }) {
  const [enabled, setEnabled] = useState(true);
  const reducedMotion = useReducedMotion();
  const motionOn = enabled && !reducedMotion;

  return (
    <MotionPreferences.Provider value={{ motionOn, reducedMotion, toggleMotion: () => setEnabled((value) => !value) }}>
      <MotionConfig reducedMotion={motionOn ? 'never' : 'always'}>
        <div className="app-root" data-motion={motionOn ? 'on' : 'off'}>{children}</div>
      </MotionConfig>
    </MotionPreferences.Provider>
  );
}

export const useMotionPreferences = () => useContext(MotionPreferences);
