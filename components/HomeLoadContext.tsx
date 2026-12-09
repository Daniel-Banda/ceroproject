"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface HomeLoadContextValue {
  isHomeReady: boolean;
  markHomeReady: () => void;
}

const HomeLoadContext = createContext<HomeLoadContextValue>({
  isHomeReady: false,
  markHomeReady: () => {},
});

export function HomeLoadProvider({ children }: { children: ReactNode }) {
  const [isHomeReady, setIsHomeReady] = useState(false);

  const markHomeReady = useCallback(() => {
    setIsHomeReady(true);
  }, []);

  return (
    <HomeLoadContext.Provider value={{ isHomeReady, markHomeReady }}>
      {children}
    </HomeLoadContext.Provider>
  );
}

export function useHomeLoad() {
  return useContext(HomeLoadContext);
}