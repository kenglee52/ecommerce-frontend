import { createContext, useState } from "react";

export const SupplierContext = createContext<any>(null);

export function SupplierProvider({ children }: any) {
  const [refresh, setRefresh] = useState(false);

  return (
    <SupplierContext.Provider value={{ refresh, setRefresh }}>
      {children}
    </SupplierContext.Provider>
  );
}