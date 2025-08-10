"use client";
import React, { useEffect, useRef } from "react";
import html2pdf from "html2pdf.js";

const ReportModal = ({ isOpen, onClose, dataset, filename }) => {
  const modalRef = useRef();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        if (modalRef.current) {
          html2pdf(modalRef.current, {
            margin: [15, 15],
            filename: filename,
            html2canvas: {
              scale: 3,
              useCORS: true,
              scrollY: 0,
              allowTaint: true,
            },
            jsPDF: {
              unit: "mm",
              format: "a4",
              orientation: "portrait",
            },
            pagebreak: { mode: "css" },
          }).then(onClose);
        }
      }, 1000);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed z-50 inset-0 bg-black bg-opacity-30 flex items-center justify-center">
      <style jsx global>{`
        @media print {
          .page-break {
            page-break-before: always !important;
            padding-top: 20px !important;
          }

          .report-section {
            margin: 20px 0 !important;
          }
        }

        .report-table {
          width: 100%;
          border-collapse: collapse;
          margin: 15px 0;
          font-family: "Courier New", monospace;
        }

        .report-table th,
        .report-table td {
          border: 1px solid #ddd;
          padding: 12px 10px; /* Increased padding */
          text-align: left;
          font-size: 12px;
          line-height: 1.4;
          word-wrap: break-word;
          white-space: normal !important;
        }

        .report-table th {
          background-color: #f8f9fa;
          font-weight: 600;
        }

        .report-section {
          margin: 25px 0;
          page-break-inside: avoid;
        }

        .table-container {
          overflow: visible !important;
        }
      `}</style>

      <div className="bg-white p-8 rounded-lg w-full max-w-4xl" ref={modalRef}>
        <h2 className="text-2xl font-bold mb-6 text-center">Expense Report</h2>

        {dataset.map((section, idx) => (
          <div
            key={idx}
            className={`report-section ${idx !== 0 ? "page-break" : ""}`}
          >
            <div className="table-container">
              <h3 className="text-lg font-semibold mb-3 px-2">
                {section?.tableHeader}
              </h3>
              <table className="report-table">
                <thead>
                  <tr>
                    {section?.tableColumns?.map((col, i) => (
                      <th key={i} style={{ minWidth: "50px" }}>
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section?.data?.map((row, rIdx) => (
                    <tr key={rIdx} style={{ pageBreakInside: "avoid" }}>
                      {row?.map((cell, cIdx) => (
                        <td key={cIdx} className="p-2">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportModal;
