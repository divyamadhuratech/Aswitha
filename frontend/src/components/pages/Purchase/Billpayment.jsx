import { useNavigate } from "react-router-dom";

function Billpayment() {
  const navigate = useNavigate();

  return (
    <div className="p-4 flex flex-col min-h-screen">
      {/* Header */}
      <div className="border rounded-xl p-6 bg-white">
        {/* Top */}
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => navigate(-1)}
            className="px-3 py-1 border rounded-lg"
          >
            ← Back
          </button>
          <div>
            <h2 className="text-lg font-semibold">Billwise Payment</h2>
            <p className="text-sm text-gray-500">
              Track bill-wise payment details
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mb-4">
          <button className="border px-3 py-1.5 rounded-lg">NEW</button>
          <button className="border px-3 py-1.5 rounded-lg">SAVE</button>
          <button className="border px-3 py-1.5 rounded-lg">DELETE</button>
          <button className="border px-3 py-1.5 rounded-lg">CLOSE</button>
        </div>

        {/* Top Inputs */}
        <div className="grid grid-cols-4 gap-4 mb-4">
          <input className="border rounded-lg px-3 py-2" placeholder="SNO." />
          <input type="date" className="border rounded-lg px-3 py-2" />
          <select className="border rounded-lg px-3 py-2">
            <option>Select Customer</option>
          </select>
          <input className="border rounded-lg px-3 py-2" placeholder="Advance Received" />
        </div>

        <hr className="my-4" />

        {/* Bill Details */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <input type="date" className="border rounded-lg px-3 py-2" placeholder="Bill Date" />
          <input className="border rounded-lg px-3 py-2" placeholder="Bill Amt" />
          <input className="border rounded-lg px-3 py-2" placeholder="Advance Paid" />
        </div>

        <div className="grid grid-cols-5 gap-4 mb-4">
          <select className="border rounded-lg px-3 py-2 col-span-2">
            <option>Select Bill</option>
          </select>
          <input className="border rounded-lg px-3 py-2" placeholder="TDS Amt" />
          <input className="border rounded-lg px-3 py-2" placeholder="Paid Amt" />
          <input className="border rounded-lg px-3 py-2" placeholder="Ledger Amt" />
        </div>

        {/* Table + Buttons */}
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2 text-left">BILL NO</th>
                <th>BILL DATE</th>
                <th>BILL AMOUNT</th>
                <th>ADVANCE PAID</th>
                <th>TDS-AMT</th>
                <th>PAID AMOUNT</th>
                <th>NETPAID</th>
                <th>NOTES</th>
                <th>LEDGER AMT</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="9" className="text-center py-6 text-gray-400">
                  No bill entries added yet
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Right Buttons */}
        <div className="flex flex-col gap-2 items-end mt-3">
          <button className="border px-4 py-1 rounded-lg">ADD</button>
          <button className="border px-4 py-1 rounded-lg">CLEAR</button>
          <button className="border px-4 py-1 rounded-lg">TOTAL</button>
        </div>

        {/* Summary Bar */}
        <div className="mt-6 bg-gray-200 rounded-lg p-3 flex flex-wrap justify-between text-sm">
          <span>ADVANCE: 0.00</span>
          <span>TDS: 0.00</span>
          <span>PAID: 0.00</span>
          <span>Other Deductions: 0</span>
          <span className="font-semibold">Grand Total: 0</span>
        </div>

        {/* Mode + Remarks */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <select className="border rounded-lg px-3 py-2">
            <option>Select Mode</option>
          </select>
          <input className="border rounded-lg px-3 py-2" placeholder="Remarks" />
        </div>

        <hr className="my-4" />

        {/* Receipt Section */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <select className="border rounded-lg px-3 py-2">
            <option>Select Receipt</option>
          </select>

          <div className="text-sm space-y-1">
            <p>ADVANCE: 0.00</p>
            <p>BILL AMOUNT: 48970.00</p>
            <p>PAYMENT: 228.00</p>
            <p>BALANCE: 48742.00</p>
          </div>
        </div>

        {/* Bottom Table */}
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2 text-left">DATE</th>
                <th>BILLNO</th>
                <th>BILLAMOUNT</th>
                <th>PAYMENT</th>
                <th>RECEIPTNO</th>
                <th>PAYTYPE</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>02 Jun 2023</td>
                <td>00232</td>
                <td>14160.00</td>
                <td>0.00</td>
                <td>0</td>
                <td>Fund Transfer</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto pt-4 text-sm text-gray-500 flex justify-between">
        <span>Admin User | {new Date().toLocaleString()}</span>
        <span>© 2026 PCB Service ERP. Version 1.0.</span>
      </div>
    </div>
  );
}

export default Billpayment;