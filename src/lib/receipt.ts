import type { Order } from "@/types";
import { formatPKR } from "@/lib/currency";

/** Opens a print-friendly receipt window for the cashier */
export function printReceipt(order: Order): void {
  const rows = order.items
    .map(
      (item) =>
        `<tr>
          <td>${item.productName}</td>
          <td style="text-align:center">${item.quantity}</td>
          <td style="text-align:right">${formatPKR(item.unitPrice * item.quantity)}</td>
        </tr>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html>
<head>
  <title>Receipt ${order.id}</title>
  <style>
    body { font-family: monospace; max-width: 300px; margin: 20px auto; font-size: 13px; }
    h1 { font-size: 16px; text-align: center; margin-bottom: 4px; }
    p { text-align: center; margin: 2px 0; color: #555; }
    table { width: 100%; border-collapse: collapse; margin: 12px 0; }
    td { padding: 4px 0; vertical-align: top; }
    .totals { border-top: 1px dashed #000; padding-top: 8px; }
    .totals div { display: flex; justify-content: space-between; margin: 4px 0; }
    .grand { font-weight: bold; font-size: 15px; }
    @media print { body { margin: 0; } }
  </style>
</head>
<body>
  <h1>Pak POS</h1>
  <p>Receipt / رسید</p>
  <p>${new Date(order.createdAt).toLocaleString("en-PK")}</p>
  <p>Order: ${order.id}</p>
  <table>
    <thead>
      <tr>
        <td><strong>Item</strong></td>
        <td style="text-align:center"><strong>Qty</strong></td>
        <td style="text-align:right"><strong>Amount</strong></td>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="totals">
    <div><span>Subtotal</span><span>${formatPKR(order.subtotal)}</span></div>
    <div><span>Tax</span><span>${formatPKR(order.tax)}</span></div>
    <div class="grand"><span>Total</span><span>${formatPKR(order.total)}</span></div>
  </div>
  <p style="margin-top:16px">شکریہ — Thank you!</p>
  <script>window.onload = () => { window.print(); };</script>
</body>
</html>`;

  const win = window.open("", "_blank", "width=360,height=600");
  if (!win) return;
  win.document.write(html);
  win.document.close();
}
