import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import logo from "../assets/round-logo2.png";

export const generatePDF = (bill) => {
  const doc = new jsPDF("p", "mm", "a4");

  const primary = "#d32f2f";
  const lightGrey = "#f5f5f5";
  const today = new Date().toLocaleDateString("en-GB");

  /* ==============================
      HEADER + ROUND LOGO
  ============================== */
  doc.setFillColor(primary);
  doc.rect(0, 0, 210, 40, "F");

  // Circle for logo
  doc.setFillColor("#fff");
  doc.circle(25, 20, 14, "F");

  // Logo inside circle
  doc.addImage(logo, "PNG", 13, 8, 24, 24);

  // Invoice title
  doc.setTextColor("#fff");
  doc.setFontSize(22);
  doc.text("INVOICE", 55, 22);

  // Right-side company info
  doc.setFontSize(10);
  doc.text("HyperPulse Softwares", 198, 10, { align: "right" });
  doc.text(`Date: ${today}`, 198, 16, { align: "right" });

  /* ==============================
      CUSTOMER INFO
  ============================== */
  doc.setFillColor(lightGrey);
  doc.rect(10, 50, 190, 50, "F");

  doc.setTextColor("#000");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Bill To:", 14, 58);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text(`Name: ${bill.customerName}`, 14, 66);
  doc.text(`Email: ${bill.email}`, 14, 72);
  doc.text(`Phone: ${bill.phone}`, 14, 78);
  doc.text(`Bike Model: ${bill.bikeModel}`, 14, 84);

  /* ==============================
      PRODUCT TABLE
  ============================== */
  const tableData = bill.items.map((item) => [
    item.product,
    item.quantity,
    item.price.toFixed(2),
    (item.quantity * item.price).toFixed(2),
  ]);

  autoTable(doc, {
    startY: 110,
    head: [["Product", "Qty", "Price", "Total"]],
    body: tableData,
    theme: "grid",
    headStyles: {
      fillColor: primary,
      textColor: "#fff",
      halign: "center",
      fontSize: 12
    },
    alternateRowStyles: { fillColor: lightGrey },
    columnStyles: {
      1: { halign: "center" },
      2: { halign: "right" },
      3: { halign: "right" }
    }
  });

  /* ==============================
      GRAND TOTAL
  ============================== */
  const finalY = doc.lastAutoTable.finalY + 15;

  const total = bill.items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  doc.setFontSize(15);
  doc.setTextColor(primary);
  doc.text("Grand Total:", 130, finalY);
  doc.text(`${total.toFixed(2)} BDT`, 198, finalY, { align: "right" });

  /* ==============================
      FOOTER — FULL CONTACT INFO
  ============================== */
  doc.setFontSize(10);
  doc.setTextColor("#333");
  doc.text("motoricbd@gmail.com | ismailsourov.brand@gmail.com | Website: motoricbd.com | Contact: 01680227758", 105, 280, { align: "center" });
  doc.text("422 Mir Shwkat Ali Road, Jhauchur, West Hazaribag, Dhaka - 1209", 105, 286, { align: "center" });
  doc.text("Powered by HyperPulse Softwares", 105, 292, { align: "center" });

  doc.save(`invoice_${bill.customerName}.pdf`);
};
