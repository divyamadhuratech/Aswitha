import { useNavigate } from "react-router-dom";

function Debitnote() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-gray-100 text-sm md:text-base flex flex-col overflow-x-hidden">

      {/* MAIN CONTAINER */}
      <div className="flex-1 bg-white border p-4 flex flex-col min-w-0">

        {/* TOP MENU */}
        <div className="flex flex-wrap gap-2 border-b pb-2 mb-3">
          {["NEW", "EDIT", "SAVE", "RESET", "DELETE", "PRINT", "CLOSE"].map((btn) => (
            <button key={btn} className="px-4 py-2 border text-sm rounded bg-gray-50">
              {btn}
            </button>
          ))}
        </div>

        {/* FORM AREA */}
        <div className="flex-1 overflow-auto space-y-3 min-w-0">

          {/* ROW 1 */}
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <span className="w-20 font-medium">NAME:</span>

            <input className="border px-3 py-2 rounded flex-1 min-w-[150px]" />

            <input
              className="border px-3 py-2 rounded flex-1 min-w-[200px]"
              value="(OLD) THE PROFESSIONAL COURIERS"
              readOnly
            />

            <span>CR NO:</span>
            <input className="border px-3 py-2 w-24 rounded shrink-0" value="014" readOnly />

            <span>DATE:</span>
            <input type="date" className="border px-3 py-2 rounded shrink-0" />
          </div>

          {/* ROW 2 */}
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <span className="w-20 font-medium">BILL NO:</span>
            <input className="border px-3 py-2 w-40 rounded shrink-0" value="00279" readOnly />

            <span>REMARKS:</span>
            <input className="border px-3 py-2 flex-1 min-w-[150px] rounded" defaultValue="FAULT" />

            <span>BILL DATE:</span>
            <input type="date" className="border px-3 py-2 rounded shrink-0" />
          </div>

          {/* TYPE */}
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2">
              <input type="radio" defaultChecked /> SERVICE
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" /> SPARES
            </label>
          </div>

          {/* ITEM ENTRY */}
          <div className="flex flex-wrap items-center gap-3 border p-3 rounded bg-gray-50 min-w-0">

            <span className="font-medium">ITEM</span>
            <input className="border px-3 py-2 rounded flex-1 min-w-[180px]" />

            <span>HSN</span>
            <input className="border px-3 py-2 w-24 rounded shrink-0" defaultValue="8448" />

            <span>QTY</span>
            <input className="border px-3 py-2 w-20 rounded shrink-0" />

            <span>PRICE</span>
            <input className="border px-3 py-2 w-24 rounded shrink-0" defaultValue="0" />

            <span>DISC</span>
            <input className="border px-3 py-2 w-20 rounded shrink-0" defaultValue="0" />

            <span>UOM</span>
            <input className="border px-3 py-2 w-20 rounded shrink-0" defaultValue="Nos" />

            <span>PART NO</span>
            <input className="border px-3 py-2 w-28 rounded shrink-0" />

            <button className="border px-4 py-2 bg-white rounded shrink-0 hover:bg-gray-100">
              ADD
            </button>
          </div>

          {/* SELECTED ITEM */}
          <div className="border px-3 py-2 text-sm bg-gray-50 rounded">
            338 PACKAGE SENSOR
          </div>

          {/* TABLE */}
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[900px] border text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border px-2 py-2">ITEM NAME</th>
                  <th className="border px-2 py-2">PRICE</th>
                  <th className="border px-2 py-2">QTY</th>
                  <th className="border px-2 py-2">AMOUNT</th>
                  <th className="border px-2 py-2">DISC</th>
                  <th className="border px-2 py-2">IGST</th>
                  <th className="border px-2 py-2">IGST AMT</th>
                  <th className="border px-2 py-2">PARTNO</th>
                  <th className="border px-2 py-2">UOM</th>
                  <th className="border px-2 py-2">NET</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan="10" className="text-center py-4 text-gray-400">
                    No items
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t pt-3 mt-3 space-y-3 min-w-0">

          {/* TOTAL */}
          <div className="flex flex-wrap items-center justify-between gap-3">

            <div className="flex gap-2">
              <button className="border px-4 py-2 rounded">CLEAR</button>
              <button className="border px-4 py-2 rounded">DISCOUNT</button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span>TOTAL</span>
              <input className="border px-3 py-2 w-24 rounded" value="0" />

              <span>TRANSPORT</span>
              <input className="border px-3 py-2 w-24 rounded" value="0" />

              <span>TAXABLE</span>
              <input className="border px-3 py-2 w-24 rounded" value="0.00" />

              <span>ROUND OFF</span>
              <input className="border px-3 py-2 w-24 rounded" value="0" />

              <span>GRAND TOTAL</span>
              <input className="border px-3 py-2 w-28 rounded" value="0.00" />
            </div>
          </div>

          {/* GST */}
          <div className="flex flex-wrap items-center gap-4">
            <span>IGST</span>
            <input className="border px-3 py-2 w-24 rounded" value="0" />

            <span>CGST</span>
            <input className="border px-3 py-2 w-24 rounded" value="0" />

            <span>SGST</span>
            <input className="border px-3 py-2 w-24 rounded" value="0" />
          </div>

          {/* FOOTER */}
          <div className="flex flex-wrap items-center justify-between border-t pt-2 gap-2 text-sm text-gray-600">
            <div className="flex items-center gap-2 min-w-0">
              <span>SELECT DC NO :</span>
              <input
                className="border px-3 py-2 rounded flex-1 min-w-[150px] max-w-[250px]"
                placeholder="Enter / Search DC No"
              />
            </div>

            <span>
              Admin | {new Date().toLocaleString()}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Debitnote;