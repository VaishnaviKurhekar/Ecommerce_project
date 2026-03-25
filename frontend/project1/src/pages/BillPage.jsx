import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "./BillPage.css";

const BillPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return <p className="text-center my-5">No bill data found</p>;
  }

  const { products = [], subtotal, discount = 0, gst, grandTotal, paymentMethod } = state;

  const downloadPdf = () => {
    const doc = new jsPDF();

    // Header
    doc.setFontSize(16);
    doc.text("🛒 MyStore Invoice", 105, 15, { align: "center" });

    // Products Table
    autoTable(doc, {
      startY: 25,
      theme: "grid",
      head: [["Product", "Quantity", "Price (₹)", "Total (₹)"]],
      body: products.map((p) => [
        p.title,
        p.qty,
        p.price.toFixed(2),
        (p.price * p.qty).toFixed(2),
      ]),
    });

    // Bill Summary
    autoTable(doc, {
      startY: doc.lastAutoTable.finalY + 8,
      theme: "grid",
      head: [["Field", "Value"]],
      body: [
        ["Subtotal", `₹${subtotal.toFixed(2)}`],
        ["Discount", `- ₹${discount.toFixed(2)}`],
        ["GST (18%)", `₹${gst.toFixed(2)}`],
        ["Grand Total", `₹${grandTotal.toFixed(2)}`],
        ["Payment Method", paymentMethod.toUpperCase()],
      ],
    });

    // Footer
    doc.setFontSize(9);
    doc.text(
      `Generated on ${new Date().toLocaleString()}`,
      14,
      doc.internal.pageSize.height - 10
    );

    doc.save(`mystore-bill-${Date.now()}.pdf`);
  };

  return (
    <div className="bill-container">
      <div className="bill-card">
        {/* Header */}
        <div className="bill-header">
          <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <button className="btn btn-primary btn-sm" onClick={downloadPdf}>
            ⬇ Download PDF
          </button>
        </div>

        {/* Company Title */}
        <h4 className="text-center fw-bold mb-3">🛒 MyStore Invoice</h4>

        {/* Products Table */}
        <table className="table bill-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Price (₹)</th>
              <th>Total (₹)</th>
            </tr>
          </thead>
          <tbody>
           {products.length > 0 ? (
  products.map((p, idx) => (
    <tr key={idx}>
      <td>{p.title}</td>
      <td>{p.qty}</td>
      <td>{p.price.toFixed(2)}</td>
      <td>{(p.price * p.qty).toFixed(2)}</td>
    </tr>
  ))
) : (
  <tr>
    <td colSpan="4">No products found</td>
  </tr>
)}
          </tbody>
        </table>

        {/* Bill Summary */}
        <table className="table bill-table mt-3">
          <tbody>
            <tr>
              <td>Subtotal</td>
              <td>₹{subtotal.toFixed(2)}</td>
            </tr>
            <tr>
              <td>Discount</td>
              <td>- ₹{discount.toFixed(2)}</td>
            </tr>
            <tr>
              <td>GST (18%)</td>
              <td>₹{gst.toFixed(2)}</td>
            </tr>
            <tr>
              <td colSpan="2"><hr /></td>
            </tr>
            <tr className="grand-total">
              <td>Grand Total</td>
              <td>₹{grandTotal.toFixed(2)}</td>
            </tr>
            <tr>
              <td>Payment Method</td>
              <td>{paymentMethod.toUpperCase()}</td>
            </tr>
          </tbody>
        </table>

        {/* Footer Note */}
        <div className="bill-footer">
          <p>Thank you for shopping with MyStore!</p>
          <p className="small text-muted">For queries, contact support@mystore.com</p>
        </div>
      </div>
    </div>
  );
};

export default BillPage;