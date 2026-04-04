import { useState } from "react";

  

import { useNavigate } from "react-router-dom";

  

function Quotations() {

  

  const navigate = useNavigate();

  

  // 🔥 REQUIRED STATES

  

  const [open, setOpen] = useState(false);

  

  const [value, setValue] = useState("");

  

   const [open2, setOpen2] = useState(false);

  const [value2, setValue2] = useState("");

  

  const options2 = ["QT001", "QT002", "QT003", "QT004"];

  

  const options = [

  

    "Supplier 1",

  

    "Supplier 2",

  

    "Supplier 3",

  

    "Supplier 4",

  

  ];

  

  

  return (

  

   <div className="min-h-screen px-4">

  

  <h1 className="mb-2 text-xl font-semibold">Quotation</h1>

  

  {/* Top Buttons */}

  <div className="flex items-center justify-between mb-2">

    <button

      onClick={() => navigate("/sales")}

      className="px-3 py-1 border rounded-lg"

    >

      ← Back

    </button>

  

    <div className="flex gap-2">

      <button className="px-3 py-1 border rounded">NEW</button>

      <button className="px-3 py-1 border rounded text-gray-400">EDIT</button>

      <button className="px-3 py-1 bg-black text-white rounded">SAVE</button>

      <button className="px-3 py-1 border rounded">RESET</button>

      <button className="px-3 py-1 border rounded">DELETE</button>

      <button className="px-3 py-1 border rounded">PRINT</button>

     

    </div>

  </div>

  

  {/* 🔥 SINGLE MAIN CONTAINER */}

  <div className="border border-gray-300 rounded-lg p-4 w-full">

    {/* 🔹 ROW 1 */}
    <div className="flex flex-wrap items-center gap-4">
      <span>NAME :</span>
      <div className="relative flex w-[800px]">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-[600px] border px-2 py-1"
        />
        <button
          onClick={() => setOpen(!open)}
          className="px-3 border bg-gray-100"
        >
          ▼
        </button>

        {open && (

          <div className="absolute top-full left-0 w-full border bg-white shadow">

            {options.map((item, i) => (

              <div

                key={i}

                onClick={() => {

                  setValue(item);

                  setOpen(false);

                }}

                className="px-3 py-2 hover:bg-gray-100 cursor-pointer"

              >

                {item}

              </div>

            ))}

          </div>

        )}

      </div>

  

      <span >QT No:</span>

      <input className="border px-2 py-1 w-[120px]" />

  

      <span>DATE :</span>

      <input type="date" className="border px-2 py-1" />

    </div>

  

<div className="border border-gray-300 rounded-lg p-4 w-full mt-3">

    {/* 🔹 ROW 2 */}

    <div className="flex flex-wrap items-center gap-4 mt-3 ">

  

      <label className="flex gap-2">

        <input type="radio" name="type" /> Purchase

      </label>

  

      <label className="flex gap-2">

        <input type="radio" name="type" /> Spare

      </label>

  

      <label className="flex gap-2">

        <input type="radio" name="type" /> Services

      </label>

  

      <button className="px-3 border bg-gray-100">☰</button>

  

      <input className="border px-2 py-1 w-[400px]" placeholder="Search item" />

  

      <input className="w-20 border px-2 py-1" placeholder="Qty" />

      <input className="w-24 border px-2 py-1" placeholder="Price" />

      <input className="w-24 border px-2 py-1" placeholder="Total" />

  

      <select className="border px-2 py-1">

        <option>Nos</option>

      </select>

    </div>

  

    {/* 🔹 TABLE */}

    <div className="flex gap-4 mt-3">

  

      <div className="flex-1 border">

        <table className="w-full text-sm">

          <thead className="bg-gray-100">

            <tr>

              <th className="border p-2 text-left">Item Name</th>

              <th className="border p-2">Qty</th>

              <th className="border p-2">Price</th>

              <th className="border p-2">Amount</th>

              <th className="border p-2">UOM</th>

            </tr>

          </thead>

        </table>

      </div>

  

      <div className="flex flex-col gap-2">

        <button className="bg-blue-500 text-white px-3 py-1">ADD</button>

        <button className="bg-gray-400 text-white px-3 py-1">CLEAR</button>

        <button className="bg-green-500 text-white px-3 py-1">TOTAL</button>

      </div>

  

    </div>

  

    {/* 🔹 BOTTOM */}

    <div className="flex justify-between mt-3 flex-wrap gap-4">

  

      <div className="flex gap-2 items-center">

        <span>REFERENCE:</span>

        <input className="border px-2 py-1 w-[600px]" />

      </div>

  

      <div className="flex gap-2 items-center">

        <span>DIS (-):</span>

        <input className="w-16 border px-1 py-1" placeholder="0" />

        <input className="w-16 border px-1 py-1" placeholder="0" />

        <span>%</span>

        <input className="w-24 border px-1 py-1" value="0.00" readOnly />

      </div>

    </div>

    </div>

  
  
  

<div className="mt-3 flex items-center justify-between flex-wrap gap-4">

  

  {/* SUB TOTAL */}

  <div className="flex items-center gap-2">

    <span>SUB TOTAL</span>

    <input

      type="number"

      className="w-[200px] border px-2 py-1"

    />

  </div>

  

  {/* CGST */}

  <div className="flex items-center gap-2">

    <span>CGST</span>

    <input

      type="number"

      value="9"

      className="w-[50px] border px-2 py-1"

    />

    <input

      type="number"

      placeholder="0.00"

      className="w-[100px] border px-2 py-1"

    />

  </div>

  

  {/* SGST */}

  <div className="flex items-center gap-2">

    <span>SGST</span>

    <input

      type="number"

      value="9"

      className="w-[50px] border px-2 py-1"

    />

    <input

      type="number"

      placeholder="0.00"

      className="w-[100px] border px-2 py-1"

    />

  </div>

  

  {/* IGST */}

  

  <div className="flex items-center gap-2">

    <span>IGST</span>

    <input

      type="number"

      value="9"

      className="w-[50px] border px-2 py-1"

    />

    <input

      type="number"

      placeholder="0.00"

      className="w-[100px] border px-2 py-1"

    />

  </div>

  

  {/* TRANSPORT */}

  <div className="flex items-center gap-2">

    <span>Transport</span>

    <input

      type="number"

      value="0.00"

      className="w-[120px] border px-2 py-1"

    />

  </div>

  

 <div className="mt-4 flex justify-evenly gap-6"  >

  

  {/* 🔹 LEFT SIDE */}

  <div className="flex flex-col gap-3 w-1/2">

  

    {/* Taxes (Wider) */}

    <div className="flex items-start gap-2">

      <span className="w-36">Taxes :</span>

      <textarea

        className="flex-1 border px-2 py-1 min-h-[50px] w-[500px]"

        placeholder="GST details..."

      />

    </div>

  

    <div className="flex items-center gap-2">

      <span className="w-36">Delivery Period :</span>

      <input className="flex-1 border px-2 py-1  w-[500px]"  />

    </div>

  

    <div className="flex items-center gap-2">

      <span className="w-36">Payment :</span>

      <input className="flex-1 border px-2 py-1  w-[500px]" />

    </div>

  

    <div className="flex items-center gap-2">

      <span className="w-36">Pack Fwd :</span>

      <input className="flex-1 border px-2 py-1  w-[500px]" />

    </div>

  

    <div className="flex items-center gap-2">

      <span className="w-36">Warranty :</span>

      <input className="flex-1 border px-2 py-1  w-[500px]" />

    </div>

  

  </div>

  

  {/* 🔹 RIGHT SIDE */}

<div className="flex flex-col gap-3 w-1/2">

  

  {/* 🔹 ROW: Round Off + Grand Total */}

  <div className="flex items-center gap-6">

  

    {/* Round Off */}

    <div className="flex items-center gap-2">

      <span className="w-32">Round Off :</span>

      <input

        className="w-[180px] border px-2 py-1"

        value="0.00"

        readOnly

      />

    </div>

  

    {/* Grand Total */}

    <div className="flex items-center gap-2">

      <span className="w-30 font-semibold">Grand Total :</span>

      <input

        className="w-[190px] border px-2 py-1 font-semibold"

        value="0.00"

        readOnly

      />

    </div>

  

  </div>

  

  {/* 🔹 BELOW FIELDS (Aligned perfectly) */}

  

  <div className="flex items-center gap-2">

    <span className="w-32">Transport :</span>

    <input className="flex-1 border px-2 py-1" />

  </div>

  

  <div className="flex items-center gap-2">

    <span className="w-32">Validity :</span>

    <input className="flex-1 border px-2 py-1" />

  </div>

  

  <div className="flex items-center gap-2">

    <span className="w-32">Guarantee :</span>

    <input className="flex-1 border px-2 py-1" />

  </div>

  

  <div className="flex items-center gap-2">

    <span className="w-32">For Sign :</span>

    <input className="flex-1 border px-2 py-1" />

  </div>

  

</div>

</div>

</div>

  

  </div>

  

 <div className="border border-gray-300 rounded-lg p-4 w-full mt-3">

<div className="mt-3">

      <label className="flex items-center gap-3">

        <span>SELECT QUOTATION NO TO VIEW / MODIFY DETAILS</span>

  

        {/* 🔹 INPUT + DROPDOWN */}

        <div className="relative flex w-[550px]">

  

          <input    

            type="text"

            value={value2}

            onChange={(e) => setValue2(e.target.value)}

            className="flex-1 border px-2 py-1"

          />

  

          {/* Dropdown Button */}

          <button

            type="button"

            onClick={() => setOpen2(!open2)}

            className="px-3 border bg-gray-100"

          >

            ▼

          </button>
          {/* Dropdown List */}

         {/* Dropdown List */}

{open2 && (
  <div className="absolute top-full left-0  border bg-white shadow z-10">
    {options2.map((item, i) => (
      <div
        key={i}
        onClick={() => {
          setValue2(item);
          setOpen2(false);
        }}
        className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
      >
        {item}

      </div>

    ))}

  </div>

)}
        </div>

      </label>

    </div>

 </div>
</div>
  );

}

  

  

export default Quotations;