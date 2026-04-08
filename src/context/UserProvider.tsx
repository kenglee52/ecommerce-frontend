import { createContext, useState } from "react";

export const UserContext = createContext<any>(null);

export function UserProvider({ children }: any) {
  const [refresh, setRefresh] = useState(false);

  return (
    <UserContext.Provider value={{ refresh, setRefresh }}>
      {children}
    </UserContext.Provider>
  );
}