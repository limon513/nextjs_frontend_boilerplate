import { useContext } from "react";
import { PDFContext } from "./PdfContextProvider";
import { getDateRange } from "@/components/utlis/dateConvertFromTo";

export default function PdfWrapper({ children, time }) {
  const { printRef, showHeaderFooter } = useContext(PDFContext);
  const dateRange = typeof time === "string" ? getDateRange(time) : time;
  return (
    <div ref={printRef} className="bg-white relative">
      {showHeaderFooter && (
        <header
          className="flex justify-between items-center pb-1 mt-5 mb-1 border-b"
          style={{ borderColor: "#000000", marginBottom: "30px" }}
        >
          <h1
            style={{
              fontWeight: "bold",
              textTransform: "uppercase",
              textAlign: "center",
              fontSize: "30px",
              marginBottom: "10px",
              color: "#0000FF",
            }}
          >
            ACHIEVE
          </h1>
          <strong
            style={{
              textAlign: "center",
              marginBottom: "10px",
            }}
          >
            {" "}
            Data Frequency: {dateRange?.[0]} to {dateRange?.[1]}
          </strong>
        </header>
      )}

      <div className="px-1">{children}</div>

      {showHeaderFooter && (
        <footer className="mt-8 border-t text-gray-700 text-xs text-center py-4">
          This document has been digitally generated and authenticated. No
          physical signature is required
        </footer>
      )}
    </div>
  );
}
