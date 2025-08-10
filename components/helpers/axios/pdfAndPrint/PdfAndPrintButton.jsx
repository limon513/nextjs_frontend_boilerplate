"use client";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useRef, useState } from "react";
import { Button, Space, Table } from "antd";
import { PrinterOutlined, CloudDownloadOutlined } from "@ant-design/icons";
import { useGetMeQuery } from "@/components/redux/services/authApi";

export default function PdfAndPrintButton({ children }) {
  const printRef = useRef();
  const [showHeaderFooter, setShowHeaderFooter] = useState(false);
  const { data } = useGetMeQuery();
  const userName = data?.data?.admin?.name || data?.data?.name;

  const generatePDF = async () => {
    setShowHeaderFooter(true);
    await new Promise((r) => setTimeout(r, 100));

    const element = printRef.current;
    const clonedElement = element.cloneNode(true);

    const buttons = clonedElement.querySelectorAll("button");
    buttons.forEach((btn) => (btn.style.display = "none"));

    const pagination = clonedElement.querySelectorAll(".ant-pagination");
    pagination.forEach((el) => (el.style.display = "none"));

    const topRightIcon = clonedElement.querySelector(
      ".absolute.hidden.md\\:block.right-2.sm\\:right-4.md\\:right-8.top-2.sm\\:top-4.md\\:top-6.z-10"
    );

    if (topRightIcon) {
      topRightIcon.style.position = "absolute";
      topRightIcon.style.top = "10px";
      topRightIcon.style.right = "18px";
      topRightIcon.style.zIndex = "10";
    }

    const logoDivs = clonedElement.querySelectorAll(
      "img, picture, [data-logo]"
    );
    logoDivs.forEach((el) => (el.style.display = "none"));

    const offScreenDiv = document.createElement("div");
    offScreenDiv.style.position = "fixed";
    offScreenDiv.style.top = "-10000px";
    offScreenDiv.style.left = "-10000px";
    offScreenDiv.style.width = element.offsetWidth + "px";
    offScreenDiv.style.background = "#fff";
    offScreenDiv.style.paddingTop = "20px";
    offScreenDiv.style.paddingBottom = "20px";

    offScreenDiv.appendChild(clonedElement);
    document.body.appendChild(offScreenDiv);

    function overrideColors(node) {
      if (node.nodeType === 1) {
        const style = window.getComputedStyle(node);
        for (let i = 0; i < style.length; i++) {
          const prop = style[i];
          const val = style.getPropertyValue(prop);
          if (val.includes("oklch")) {
            node.style.setProperty(prop, "#121212");
          }
        }
        node.childNodes.forEach((child) => overrideColors(child));
      }
    }
    overrideColors(clonedElement);

    const canvas = await html2canvas(clonedElement, {
      backgroundColor: "#fff",
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // const imgProps = pdf.getImageProperties(imgData);
    // const imgWidth = pdfWidth;
    // const imgHeight = (imgProps.height * imgWidth) / imgProps.width;

    // let heightLeft = imgHeight;
    // let position = 0;

    // pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    // heightLeft -= pdfHeight;

    // while (heightLeft > 0) {
    //   position = heightLeft - imgHeight;
    //   pdf.addPage();
    //   pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    //   heightLeft -= pdfHeight;
    // }

    const padding = 10;

    const imgProps = pdf.getImageProperties(imgData);

    const imgWidth = pdfWidth - padding * 2;
    const imgHeight = (imgProps.height * imgWidth) / imgProps.width;
    const usablePageHeight = pdfHeight - padding * 2;

    let heightLeft = imgHeight;
    let position = padding;

    pdf.addImage(imgData, "PNG", padding, position, imgWidth, imgHeight);
    heightLeft -= usablePageHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight + padding;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", padding, position, imgWidth, imgHeight);
      heightLeft -= usablePageHeight;
    }

    //
    const now = new Date();
    const formattedDate =
      now.toLocaleDateString() + " " + now.toLocaleTimeString();
    pdf.setFontSize(10);
    pdf.text(
      `Download By:${userName} (${formattedDate})`,
      10,
      pdf.internal.pageSize.getHeight() - 10
    );

    pdf.save("Achieves_Report_Download.pdf");
    document.body.removeChild(offScreenDiv);
    setShowHeaderFooter(false);
  };

  const handlePrint = async () => {
    setShowHeaderFooter(true);
    await new Promise((r) => setTimeout(r, 100));

    const element = printRef.current;
    const clonedElement = element.cloneNode(true);

    const buttons = clonedElement.querySelectorAll("button");
    buttons.forEach((btn) => (btn.style.display = "none"));

    const footer = clonedElement.querySelectorAll("footer");
    footer.forEach((btn) => (btn.style.display = "none"));

    const pagination = clonedElement.querySelectorAll(".ant-pagination");
    pagination.forEach((el) => (el.style.display = "none"));

    const headers = clonedElement.querySelectorAll("h1");
    headers.forEach((header) => {
      if (header.textContent.trim() === "রিপোর্ট") {
        header.style.display = "none";
      }
    });

    const topRightIcon = clonedElement.querySelector(
      ".absolute.hidden.md\\:block.right-2.sm\\:right-4.md\\:right-8.top-2.sm\\:top-4.md\\:top-6.z-10"
    );
    if (topRightIcon) {
      topRightIcon.style.position = "absolute";
      topRightIcon.style.top = "0rem";
      topRightIcon.style.right = "1rem";
      topRightIcon.style.zIndex = "10";
    }

    const logoDivs = clonedElement.querySelectorAll(
      "img, picture, [data-logo]"
    );
    logoDivs.forEach((el) => (el.style.display = "none"));

    const offScreenDiv = document.createElement("div");
    offScreenDiv.style.position = "fixed";
    offScreenDiv.style.top = "-10000px";
    offScreenDiv.style.left = "-10000px";
    offScreenDiv.style.width = element.offsetWidth + "px";
    offScreenDiv.style.background = "#fff";
    offScreenDiv.style.paddingTop = "20px";
    offScreenDiv.style.paddingBottom = "20px";
    offScreenDiv.appendChild(clonedElement);
    document.body.appendChild(offScreenDiv);

    // Wait a bit to let browser render
    await new Promise((r) => setTimeout(r, 200));

    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
  <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Invoice</title>
  <style>
    * {
      box-sizing: border-box;
      font-family: Arial, sans-serif;
    }

    body {
      background: #f4f4f4;
      padding: 10px;
    }

    .invoice {
      margin: auto;
      background: #fff;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 0 10px rgba(0,0,0,0.1);
    }

    .invoice-header {
      text-align: center;
      margin-bottom: 30px;
    }

    .invoice-header h2 {
      margin-bottom: 5px;
    }

    .invoice-details {
      display: flex;
      justify-content: space-between;
      margin-bottom: 20px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 30px;
    }

    table th, table td {
      border: 1px solid #ddd;
      padding: 12px;
      text-align: left;
    }

    table th {
      background: #f0f0f0;
    }

    .total {
      font-weight: bold;
      font-size: 1.1em;
      border-top: 2px solid #000;
      margin-top: 10px;
    }

    .clear {
      clear: both;
    }

    . invoice-footer {
    text-align: center;

    }

    .invoice-footer p {
      font-size: 0.9em;
      color: #666;
       text-align: center;
    }
  </style>
</head>
<body>
  <div class="invoice">
    ${offScreenDiv.innerHTML}
    <div class="invoice-footer">
      <p>This document has been digitally generated and authenticated. No
          physical signature is required</p>
    </div>
  </div>

</body>
</html>

        `);
    // ${offScreenDiv.innerHTML}
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();

    document.body.removeChild(offScreenDiv);
    setShowHeaderFooter(false);
  };

  return (
    <>
      <div
        ref={printRef}
        className="bg-white p-4"
        style={{ position: "relative" }}
      >
        {showHeaderFooter && (
          <header
            className="flex justify-between items-center pb-1 mt-5 mb-1"
            style={{ borderColor: "#000" }}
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
          </header>
        )}

        <div>
          <div className="mb-4 hidden md:flex md:flex-wrap md:gap-x-2">
            <Button
              icon={<PrinterOutlined />}
              onClick={handlePrint}
              size="large"
              style={{ backgroundColor: "#ffde70" }}
            >
              প্রিন্ট করুন
            </Button>
            <Button
              type="primary"
              icon={<CloudDownloadOutlined />}
              onClick={generatePDF}
              size="large"
            >
              ডাউনলোড
            </Button>
          </div>
          {children}
        </div>
        {showHeaderFooter && (
          <footer
            className="mt-8 border-t pt-4 text-gray-700 text-xs text-center"
            style={{ borderColor: "#000" }}
          >
            This document has been digitally generated and authenticated. No
            physical signature is required.
          </footer>
        )}
      </div>
      <style>{`
        .pdf-table-row td {
          border: 1px solid #d9d9d9 !important;
        }
        .pdf-table-row th {
          border: 1px solid #d9d9d9 !important;
        }
        .hide-for-pdf {
          display: none !important;
        }
      `}</style>
    </>
  );
}
