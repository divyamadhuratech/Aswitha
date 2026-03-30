import { useNavigate } from "react-router-dom";

function SupplierAdvance() {
  const navigate = useNavigate();

  return (
    <div className="p-4 flex flex-col min-h-screen">

      {/* Header */}
      <div className="border rounded-xl p-6 bg-white mb-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="px-3 py-1 border rounded-lg"
            >
              ← Back
            </button>

            <div>
              <h2 className="text-lg font-semibold">Supplier Advance</h2>
              <p className="text-sm text-gray-500">
                Record and track advance payments made to suppliers
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="border px-3 py-1.5 rounded-lg">New</button>
            <button className="border px-3 py-1.5 rounded-lg text-gray-400">Edit</button>
            <button className="bg-black text-white px-3 py-1.5 rounded-lg">Save</button>
            <button className="border px-3 py-1.5 rounded-lg">Reset</button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-5 gap-4 mb-4">
        <div className="p-4 rounded-xl bg-blue-100">
          <p className="text-sm">Total Advances</p>
          <p className="text-xl font-bold">4</p>
        </div>

        <div className="p-4 rounded-xl bg-yellow-100">
          <p className="text-sm">Pending</p>
          <p className="text-xl font-bold">3</p>
        </div>

        <div className="p-4 rounded-xl bg-orange-100">
          <p className="text-sm">Pending Amount</p>
          <p className="text-xl font-bold">₹ 33,500</p>
        </div>

        <div className="p-4 rounded-xl bg-green-100">
          <p className="text-sm">Adjusted Amount</p>
          <p className="text-xl font-bold">₹ 25,000</p>
        </div>

        <div className="p-4 rounded-xl bg-purple-100">
          <p className="text-sm">Total TDS</p>
          <p className="text-xl font-bold">₹ 350</p>
        </div>
      </div>

      {/* Form */}
      <div className="border rounded-xl p-6 bg-white mb-4">
        <p className="font-medium mb-4">NEW ENTRY — ADV-005</p>

        <div className="grid grid-cols-4 gap-4 mb-4">
          <input className="border rounded-lg px-3 py-2" value="RCP-005" readOnly />
          <select className="border rounded-lg px-3 py-2">
            <option>Select supplier</option>
          </select>
          <input className="border rounded-lg px-3 py-2" placeholder="Contact person name" />
          <input type="date" className="border rounded-lg px-3 py-2" />
        </div>

        <div className="grid grid-cols-4 gap-4 mb-4">
          <select className="border rounded-lg px-3 py-2">
            <option>Select mode</option>
          </select>
          <select className="border rounded-lg px-3 py-2">
            <option>Select bank</option>
          </select>
          <input className="border rounded-lg px-3 py-2" placeholder="Reference number" />
          <input type="date" className="border rounded-lg px-3 py-2" />
        </div>

        <div className="grid grid-cols-4 gap-4 mb-4">
          <input className="border rounded-lg px-3 py-2" placeholder="Paid Amount" />
          <input className="border rounded-lg px-3 py-2" placeholder="TDS" />
          <input className="border rounded-lg px-3 py-2 bg-green-100" value="₹ 0.00" readOnly />
          <input className="border rounded-lg px-3 py-2" placeholder="Received By" />
        </div>

        <textarea
          className="w-full border rounded-lg px-3 py-2"
          placeholder="Purpose or notes for this advance..."
        />
      </div>

      {/* Table Section */}
      <div className="border rounded-xl p-6 bg-white flex-grow overflow-auto">
        <p className="font-medium mb-4">ADVANCE RECORDS</p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[1200px]">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 text-left">S.NO</th>
                <th>RECEIPT NO</th>
                <th>SUPPLIER</th>
                <th>NAME</th>
                <th>DATE</th>
                <th>PAID AMT</th>
                <th>TDS</th>
                <th>MODE</th>
                <th>BANK</th>
                <th>REF NO</th>
                <th>RECEIVED BY</th>
                <th>REMARK</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-t">
                <td className="p-2">ADV-001</td>
                <td className="text-blue-600">RCP-001</td>
                <td>SHAMMAH ELECTRONICS</td>
                <td>Rahul Sharma</td>
                <td>2026-02-15</td>
                <td>₹ 25,000</td>
                <td className="text-purple-600">₹ 250</td>
                <td>NEFT</td>
                <td>Kotak Mahindra</td>
                <td>NEFT2026002341</td>
                <td>Accounts Dept</td>
                <td>Advance for Feb</td>
                <td className="text-green-600">Adjusted</td>
                <td>✏️ 🗑️</td>
              </tr>

              <tr className="border-t">
                <td className="p-2">ADV-002</td>
                <td className="text-blue-600">RCP-002</td>
                <td>Tech Solutions Ltd</td>
                <td>Priya Nair</td>
                <td>2026-03-01</td>
                <td>₹ 10,000</td>
                <td className="text-purple-600">₹ 100</td>
                <td>Cheque</td>
                <td>HDFC Bank</td>
                <td>004521</td>
                <td>Finance Team</td>
                <td>Advance for spare</td>
                <td className="text-yellow-600">Pending</td>
                <td>✏️ 🗑️</td>
              </tr>

              <tr className="border-t">
                <td className="p-2">ADV-003</td>
                <td className="text-blue-600">RCP-003</td>
                <td>Electronics Hub</td>
                <td>Arjun Mehta</td>
                <td>2026-03-10</td>
                <td>₹ 15,000</td>
                <td>-</td>
                <td>UPI</td>
                <td>-</td>
                <td>UPI260310001</td>
                <td>Store Manager</td>
                <td>Advance for PCB</td>
                <td className="text-yellow-600">Pending</td>
                <td>✏️ 🗑️</td>
              </tr>

              <tr className="border-t">
                <td className="p-2">ADV-004</td>
                <td className="text-blue-600">RCP-004</td>
                <td>PCB Solutions Pvt Ltd</td>
                <td>Sneha Iyer</td>
                <td>2026-03-12</td>
                <td>₹ 8,500</td>
                <td>-</td>
                <td>Cash</td>
                <td>-</td>
                <td>-</td>
                <td>Purchase Dept</td>
                <td>Cash advance</td>
                <td className="text-yellow-600">Pending</td>
                <td>✏️ 🗑️</td>
              </tr>
            </tbody>

            {/* Footer Row */}
            <tfoot>
              <tr className="font-semibold border-t">
                <td colSpan="5"></td>
                <td>₹ 58,500</td>
                <td className="text-purple-600">₹ 350</td>
                <td colSpan="7"></td>
              </tr>
            </tfoot>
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

export default SupplierAdvance;