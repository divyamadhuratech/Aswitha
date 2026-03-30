import { useNavigate } from "react-router-dom";

function Debitnote() {
  const navigate = useNavigate();

  return (
    <div className="p-4 flex flex-col min-h-screen">
      {/* Main Container */}
      <div className="border rounded-xl p-6 bg-white flex-grow">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold">Debit Note</h2>

          <div className="flex gap-2">
            <button className="border px-3 py-1.5 rounded-lg">NEW</button>
            <button className="border px-3 py-1.5 rounded-lg">EDIT</button>
            <button className="border px-3 py-1.5 rounded-lg bg-black text-white">SAVE</button>
            <button className="border px-3 py-1.5 rounded-lg">CLOSE</button>
          </div>
        </div>

        {/* Top Form */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <label className="text-sm">NAME</label>
            <select className="w-full border rounded-lg px-3 py-2 mt-1">
              <option>Select supplier</option>
            </select>
          </div>

          <div>
            <label className="text-sm">ORDER</label>
            <input className="w-full border rounded-lg px-3 py-2 mt-1 bg-gray-100" value="014" readOnly />
          </div>

          <div>
            <label className="text-sm">Date</label>
            <input type="date" className="w-full border rounded-lg px-3 py-2 mt-1" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm">BILL NO</label>
            <input className="w-full border rounded-lg px-3 py-2 mt-1 bg-gray-100" value="00279" readOnly />
          </div>

          <div>
            <label className="text-sm">BILL DATE</label>
            <input type="date" className="w-full border rounded-lg px-3 py-2 mt-1" />
          </div>
        </div>

        {/* Item Type */}
        <div className="mb-4">
          <p className="text-sm font-medium mb-2">Item Type</p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input type="radio" name="type" defaultChecked /> Service
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="type" /> Spare
            </label>
          </div>
        </div>

        {/* Item Entry */}
        <div className="border rounded-lg p-4">
          <div className="grid grid-cols-7 gap-3 mb-3">
            <input placeholder="HSN" className="border rounded-lg px-2 py-2" />
            <select className="border rounded-lg px-2 py-2">
              <option>Select item</option>
            </select>
            <input placeholder="Price" className="border rounded-lg px-2 py-2" />
            <input placeholder="Qty" className="border rounded-lg px-2 py-2" />
            <input placeholder="Discount%" className="border rounded-lg px-2 py-2" />
            <input placeholder="IGST%" className="border rounded-lg px-2 py-2" />
            <button className="bg-black text-white rounded-lg">ADD</button>
          </div>

          <div className="flex justify-between items-center mb-3">
            <input placeholder="CGST%" className="border rounded-lg px-2 py-2 w-40" />
            <button className="border px-4 py-1 rounded-lg">CLEAR</button>
          </div>

          {/* Table */}
          <table className="w-full text-sm border-t">
            <thead className="text-gray-500">
              <tr>
                <th className="py-2 text-left">S.NO</th>
                <th>ITEM NAME</th>
                <th>PRICE</th>
                <th>QTY</th>
                <th>AMOUNT</th>
                <th>IGST%</th>
                <th>IGST AMT</th>
                <th>CGST%</th>
                <th>CGST AMT</th>
                <th>HSN</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="11" className="text-center py-6 text-gray-400">
                  No items added yet
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Calculation Section */}
        <div className="mt-6 border rounded-xl bg-gray-50 p-6">
          <div className="flex justify-end">
            <div className="w-full max-w-md text-sm space-y-3">

              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal:</span>
                <span>₹0.00</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Total Discount:</span>
                <span>₹0.00</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Total IGST:</span>
                <span>₹0.00</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Total CGST:</span>
                <span>₹0.00</span>
              </div>

              <div className="border-t pt-3 flex justify-between items-center">
                <span className="font-semibold text-base">Grand Total:</span>
                <span className="font-bold text-blue-600 text-lg">₹0.00</span>
              </div>

            </div>
          </div>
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

export default Debitnote;