import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const generatePDF = (bill) => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Invoice", 14, 20);

  doc.setFontSize(12);
  doc.text(`Customer: ${bill.customerName}`, 14, 35);
  doc.text(`Email: ${bill.email}`, 14, 42);
  doc.text(`Phone: ${bill.phone}`, 14, 49);

  const tableData = bill.items.map((item) => [
    item.product,
    item.quantity,
    item.price,
    item.quantity * item.price,
  ]);

  const total = bill.items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  autoTable(doc, {
    startY: 60,
    head: [["Product", "Qty", "Price", "Total"]],
    body: tableData,
  });

  doc.text(`Grand Total: ${total}`, 14, doc.lastAutoTable.finalY + 10);

  doc.save(`invoice_${bill.customerName}.pdf`);
};
