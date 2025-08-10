"use client";
import { createContext, useRef, useState } from "react";

export const PDFContext = createContext(null);

export default function PDFContextProvider({ children }) {
  const printRef = useRef();
  const [showHeaderFooter, setShowHeaderFooter] = useState(false);

  return (
    <PDFContext.Provider
      value={{ printRef, showHeaderFooter, setShowHeaderFooter }}
    >
      <>{children}</>
    </PDFContext.Provider>
  );
}
