import BillForm from "./Components/BillForm";
import { generatePDF } from "./Utils/pdfGenerator";
import { exportToExcel } from "./Utils/excelExport";
import { useState } from "react";

const App = () => {
  const [sales, setSales] = useState([]);

  const handleGenerateBill = (bill) => {
    // Save sales for Excel
    const billSales = bill.items.map((item) => ({
      customerName: bill.customerName,
      email: bill.email,
      phone: bill.phone,
      product: item.product,
      quantity: item.quantity,
      total: item.quantity * item.price,
    }));

    setSales((prev) => [...prev, ...billSales]);

    // ✅ AUTO DOWNLOAD PDF
    generatePDF(bill);
  };

  return (
    <>
      <BillForm onGenerate={handleGenerateBill} />

      {sales.length > 0 && (
        <div className="fixed bottom-5 right-5">
          <button
            className="btn btn-secondary"
            onClick={() => exportToExcel(sales)}
          >
            Download Sales Excel
          </button>
        </div>
      )}
    </>
  );
};

export default App;
