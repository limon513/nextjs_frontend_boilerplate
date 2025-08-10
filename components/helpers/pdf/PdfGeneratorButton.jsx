"use client";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useContext } from "react";
import { PDFContext } from "./PdfContextProvider";
import PdfDownloadIconButton from "@/components/ui/PdfDownloadIconButton";
import { useGetMeQuery } from "@/components/redux/services/authApi";

export default function PdfGeneratorButton({
  fileName = "Achive Management Report",
}) {
  const { printRef, setShowHeaderFooter } = useContext(PDFContext);
  const { data } = useGetMeQuery();
  const userName = data?.data?.admin?.name || data?.data?.name;
  const generatePDF = async () => {
    setShowHeaderFooter(true);
    await new Promise((r) => setTimeout(r, 100));

    const element = printRef.current;
    const clonedElement = element.cloneNode(true);

    // Hide unwanted elements
    clonedElement
      .querySelectorAll("button, .ant-pagination, img, picture, [data-logo]")
      .forEach((el) => {
        el.style.display = "none";
      });

    const originalCanvases = element.querySelectorAll("canvas");
    const clonedCanvases = clonedElement.querySelectorAll("canvas");

    originalCanvases?.forEach((canvas, index) => {
      const img = document.createElement("img");
      img.src = canvas.toDataURL("image/png");
      img.style.width = canvas.style.width;
      img.style.height = canvas.style.height;
      img.style.display = canvas.style.display;
      img.style.maxWidth = "100%";

      const clonedCanvas = clonedCanvases[index];
      clonedCanvas.parentNode.replaceChild(img, clonedCanvas);
    });

    const offScreenDiv = document.createElement("div");
    offScreenDiv.style.position = "fixed";
    offScreenDiv.style.top = "-10000px";
    offScreenDiv.style.left = "-10000px";
    offScreenDiv.style.width = element.offsetWidth + "px";
    offScreenDiv.style.background = "#fff";
    offScreenDiv.style.padding = "20px";
    offScreenDiv.appendChild(clonedElement);
    document.body.appendChild(offScreenDiv);

    function overrideColors(node) {
      if (node.nodeType === 1) {
        const style = window.getComputedStyle(node);
        for (let i = 0; i < style.length; i++) {
          const prop = style[i];
          const val = style.getPropertyValue(prop);
          if (val.includes("oklch")) node.style.setProperty(prop, "#121212");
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
    // const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

    // let heightLeft = imgHeight;
    // let position = 0;

    // pdf.addImage(imgData, "PNG", 10, position, pdfWidth, imgHeight);
    // heightLeft -= pdfHeight;

    // while (heightLeft > 0) {
    //   position = heightLeft - imgHeight;
    //   pdf.addPage();
    //   pdf.addImage(imgData, "PNG", 10, position, pdfWidth, imgHeight);
    //   heightLeft -= pdfHeight;
    // }

    const padding = 10;

    const imgProps = pdf.getImageProperties(imgData);

    // Calculate width and height within the padded area
    const imgWidth = pdfWidth - padding * 2;
    const imgHeight = (imgProps.height * imgWidth) / imgProps.width;

    // Calculate usable height inside padding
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

    const now = new Date();
    const formattedDate =
      now.toLocaleDateString() + " " + now.toLocaleTimeString();
    pdf.setFontSize(10);
    pdf.text(
      `Download By: ${userName} (${formattedDate})`,
      10,
      pdf.internal.pageSize.getHeight() - 10
    );

    pdf.save(`${fileName}.pdf`);
    document.body.removeChild(offScreenDiv);
    setShowHeaderFooter(false);
  };

  return <PdfDownloadIconButton onClick={generatePDF} />;
}
