import { createContext, useContext } from 'react';

interface GlossaryContextValue {
  savedIds: string[];
  activeTermId: string | null;
  inspectTerm: (id: string | null) => void;
  toggleSaved: (id: string) => void;
  openDrawerWithTerm: (id?: string) => void;
}

export const GlossaryContext = createContext<GlossaryContextValue>({
  savedIds: [],
  activeTermId: null,
  inspectTerm: () => {},
  toggleSaved: () => {},
  openDrawerWithTerm: () => {},
});

export function useGlossary() {
  return useContext(GlossaryContext);
}
