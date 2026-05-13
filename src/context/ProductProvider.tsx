import { createContext, useState } from "react";

export const ProductContext = createContext<any>(null);

export function ProductProvider({ children }: any) {
  const [refresh, setRefresh] = useState(false);

  return (
    <ProductContext.Provider value={{ refresh, setRefresh }}>
      {children}
    </ProductContext.Provider>
  );
}
