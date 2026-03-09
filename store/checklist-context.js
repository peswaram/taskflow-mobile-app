import { createContext, useState } from 'react';

export const ChecklistContext = createContext({
  checklists: [],
  setChecklists: () => {},
});

function ChecklistContextProvider({ children }) {
  const [checklists, setChecklists] = useState([]);

  const value = {
    checklists: checklists,
    setChecklists: setChecklists,
  };

  return (
    <ChecklistContext.Provider value={value}>
      {children}
    </ChecklistContext.Provider>
  );
}

export default ChecklistContextProvider;