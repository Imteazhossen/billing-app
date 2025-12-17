import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export const exportToExcel = (salesData) => {
  const worksheet = XLSX.utils.json_to_sheet(salesData);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Sales");

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const blob = new Blob([excelBuffer], {
    type: "application/octet-stream",
  });

  saveAs(blob, "sales_data.xlsx");
};
