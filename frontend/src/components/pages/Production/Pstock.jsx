import { useNavigate } from "react-router-dom";

function Pstock() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col mt-4 p-4 gap-4">

      {/* Top Row */}
      <div className="flex items-center gap-4">
        <button
          className="px-4 py-2 ms-5 border rounded-xl bg-white hover:bg-gray-50 text-[15px] font-medium"
          onClick={() => navigate("/production")}
        >
          Go Back
        </button>

        <h1 className="text-xl ms-5 font-semibold">STOCK VIEW</h1>
      </div>

      {/* Second Row */}
      <div className="flex items-center gap-12 px-6 py-2 mx-5">
        <label className="flex items-center gap-2">
          <input type="radio" name="type" />
          Spare
        </label>

        <label className="flex items-center gap-2">
          <input type="radio" name="type" />
          Product
        </label>

        <div className="flex items-center gap-2 ml-5">
          <span>Name:</span>
          <input
            type="text"
            className="border px-3 py-1 w-[700px] rounded-md focus:outline-none focus:ring-1"
          />
        </div>
      </div>

      {/* Third Section (Full Remaining Space) */}
      <div className="flex-1 border rounded-md bg-gray-50">
        {/* content goes here */}
      </div>

    </div>
  );
}

export default Pstock;