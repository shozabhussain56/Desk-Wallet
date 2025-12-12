import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const generatePDF = (transactions, total_income, total_expense, cash_in_hand, month, year) => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text(`Expense Report - ${month}/${year}`, 14, 22);

  const tableColumn = ["Date", "Category", "Description", "Amount"];
  const tableRows = [];

  transactions.forEach(tx => {
    const txData = [
      tx.date,
      tx.category_name,
      tx.description || "-",
      tx.amount
    ];
    tableRows.push(txData);
  });

  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
    startY: 30,
  });

  doc.setFontSize(14);
  doc.text(`Total Income: Rs. ${total_income}`, 14, doc.lastAutoTable.finalY + 10);
  doc.text(`Total Expense: Rs. ${total_expense}`, 14, doc.lastAutoTable.finalY + 18);
  doc.text(`Cash in Hand: Rs. ${cash_in_hand}`, 14, doc.lastAutoTable.finalY + 26);

  doc.save(`Expense_Report_${month}_${year}.pdf`);
};
