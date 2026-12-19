"use client";

import { createContext, useContext, useState, type Dispatch, type PropsWithChildren, type SetStateAction } from "react";

interface NavigationMenuContextValue {
  menuOpen: boolean;
  setMenuOpen: Dispatch<SetStateAction<boolean>>;
}

const NavigationMenuContext = createContext<NavigationMenuContextValue | null>(null);

export function NavigationMenuProvider({ children }: PropsWithChildren) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <NavigationMenuContext.Provider value={{ menuOpen, setMenuOpen }}>
      {children}
    </NavigationMenuContext.Provider>
  );
}

export function useNavigationMenu(): NavigationMenuContextValue {
  const context = useContext(NavigationMenuContext);
  if (!context) throw new Error("useNavigationMenu must be used inside NavigationMenuProvider");
  return context;
}
