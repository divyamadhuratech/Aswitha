import { useNavigate } from "react-router-dom";

function ProductionEntry() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col p-4 gap-4">

      {/* Top Row */}
      <div className="flex items-center gap-4">
        <button
          className="px-4 py-2 border rounded-xl bg-white hover:bg-gray-50 text-[15px] font-medium"
          onClick={() => navigate("/production")}
        >
          Go Back
        </button>

        <h1 className="text-xl font-semibold">Production Entry</h1>
      </div>

      {/* Main Card */}
      <div className="border rounded-md p-4 bg-gradient-to-r from-cyan-200 to-blue-200 flex flex-col gap-4">

        {/* Toolbar */}
        <div className="flex gap-6 text-blue-800 font-semibold text-sm">
          <button>NEW</button>
          <button>EDIT</button>
          <button>SAVE</button>
          <button>RESET</button>
          <button>DELETE</button>
          <button>PRINT</button>
          <button>CLOSE</button>
        </div>

        {/* Row 1 */}
        <div className="flex items-center gap-6 text-sm">
          <span>SNO:</span>

          <div className="flex items-center gap-2 flex-1">
            <span>EMPLOYEE NAME:</span>
            <input className="border px-2 py-1 flex-1 rounded" />
          </div>

          <div className="flex items-center gap-2">
            <span>DATE:</span>
            <input type="date" className="border px-2 py-1 rounded" />
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex items-center gap-6 text-sm">
          <label className="flex items-center gap-1">
            <input type="radio" name="type" />
            Service
          </label>

          <label className="flex items-center gap-1">
            <input type="radio" name="type" />
            Spares
          </label>

          <span>Stock: 0</span>
        </div>

        {/* Middle Section */}
        <div className="flex gap-4">

          {/* LEFT SIDE */}
          <div className="flex-1 flex flex-col gap-3">

            {/* Input Row */}
            <div className="flex items-center gap-3 text-sm">
              <input
                placeholder="Item Name"
                className="border px-2 py-1 flex-1 rounded"
              />

              <input
                placeholder="Qty"
                className="border px-2 py-1 w-20 rounded"
              />

              <input
                placeholder="UOM"
                className="border px-2 py-1 w-20 rounded"
              />

              <input
                placeholder="Remarks"
                className="border px-2 py-1 flex-1 rounded"
              />
            </div>

            {/* Table */}
            <div className="border rounded bg-white h-64 overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="border px-2 py-1">Item Name</th>
                    <th className="border px-2 py-1">Quantity</th>
                    <th className="border px-2 py-1">UOM</th>
                    <th className="border px-2 py-1">Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border px-2 py-1">Sample</td>
                    <td className="border px-2 py-1">0</td>
                    <td className="border px-2 py-1">Nos</td>
                    <td className="border px-2 py-1">-</td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>

          {/* RIGHT SIDE BUTTONS */}
          <div className="flex flex-col gap-3 mt-1">
            <button className="w-24 px-2 py-2 border bg-white rounded hover:bg-gray-100 text-sm">
              Add
            </button>

            <button className="w-24 px-2 py-2 border bg-white rounded hover:bg-gray-100 text-sm">
              Clear
            </button>
          </div>

        </div>

        {/* Bottom Total */}
        <div className="flex justify-end items-center gap-4 text-sm">
          <span className="font-semibold">TOTAL</span>
          <input
            value="0.00"
            readOnly
            className="border px-2 py-1 w-24 rounded bg-gray-100"
          />
        </div>

      </div>
    </div>
  );
}

export default ProductionEntry;