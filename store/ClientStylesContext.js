import { createContext } from 'react';

export const ClientStylesContext = createContext({});

function ClientStylesProvider({ children }) {
  return (
    <ClientStylesContext.Provider value={{}}>
      {children}
    </ClientStylesContext.Provider>
  );
}

export { ClientStylesProvider };