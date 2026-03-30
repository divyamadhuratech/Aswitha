import { ArrowLeft, Search, Plus, Edit2, Trash2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import React from "react";
import { X } from "lucide-react";
import { errorToast, successToast } from "../../ui/nottifications";

const Stock = ({onClose}) => {
      
const navigate = useNavigate();
const [activeTab,setActiveTab] = useState("spares");
const [showform,setShowform] = useState(false);
const [sparedata,setsapredata]=useState([]);
const [componentdata,setcomponentdata] = useState([]);

const [editOpen,setEditOpen] = useState(false);
const [selectedId,setSelectedId] = useState(null);
const [editQty,setEditQty] = useState("");
const [searchTerm,setSearchTerm] = useState("");

// Form state
const [formData, setFormData] = useState({
  itemName: '',
  hsnCode: '',
});

// api
const Api_url = "http://localhost:3000/api";

// Fetch all Spare Data;
const spare = () => {
   fetch (`${Api_url}/spares/all`)
    .then(res => res.json())
    .then(data => setsapredata(data))
    .catch(err => console.log(err)); 
} 

React.useEffect(() => {
    spare();
}, []);

// Fetch all Component Data;
const component = () => {
  fetch (`${Api_url}/components/all`)
   .then(res => res.json())
   .then(data => setcomponentdata(data))
   .catch(err => console.log(err));
}

React.useEffect(() => {
    component();
}, []);
  
// Edit quantity;
const updateqty = async () => {
   try {
     if(!editQty){
      return errorToast("Quantity is required");
     }
   
     let Endpoint = "";
     
     if(activeTab === "spares"){
       Endpoint = `${Api_url}/spares/updateqty/${selectedId}`;
     } else if(activeTab === "Components"){
       Endpoint = `${Api_url}/components/updateqty/${selectedId}`;
     }
     
     const response = await fetch(Endpoint, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({quantity: parseInt(editQty)}),
     });
     
     if(!response.ok){
       const errorData = await response.json();
       return errorToast(errorData.message || "Failed to update quantity");
     }
     
     successToast("Quantity updated successfully");
     setEditOpen(false);
     activeTab === "spares" ? spare() : component();
   } catch(error) {
     errorToast("Update Failed");
   }
};

// Delete item
const deleteItem = async (id) => {
  if (!window.confirm('Are you sure you want to delete this item?')) {
    return;
  }

  try {
    let Endpoint = "";
    
    if (activeTab === "spares") {
      Endpoint = `${Api_url}/spares/delete/${id}`;
    } else if (activeTab === "Components") {
      Endpoint = `${Api_url}/components/delete/${id}`;
    }
    
    const response = await fetch(Endpoint, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      return errorToast(errorData.message || "Failed to delete item");
    }
    
    successToast("Item deleted successfully");
    activeTab === "spares" ? spare() : component();
    
  } catch (error) {
    console.error("Delete error:", error);
    errorToast("Failed to delete item");
  }
};

// Save new item
const saveNewItem = async () => {
  // Validation
  if (!formData.itemName.trim()) {
    return errorToast("Item name is required");
  }
  if (!formData.hsnCode.trim()) {
    return errorToast("HSN code is required");
  }

  try {
    let Endpoint = "";
    let payload = {};

    if (activeTab === "spares") {
      Endpoint = `${Api_url}/spares/create`;
      payload = {
        spare_name: formData.itemName,
        hsn_code: formData.hsnCode,
      };
    } else if (activeTab === "Components") {
      Endpoint = `${Api_url}/components/create`;
      payload = {
        component_name: formData.itemName,
        hsn_code: formData.hsnCode,
      };
    }

    const response = await fetch(Endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return errorToast(errorData.message || "Failed to save item");
    }

    successToast(`${activeTab === 'spares' ? 'Spare' : 'Component'} added successfully`);
    
    // Reset form
    setFormData({
      itemName: '',
      hsnCode: '',
    });
    
    // Close form
    setShowform(false);
    
    // Refresh data
    activeTab === "spares" ? spare() : component();
    
  } catch (error) {
    console.error("Save error:", error);
    errorToast("Failed to save item");
  }
};

// Prefill for edit
const prefill = (id) => {
  setSelectedId(id);
  if(activeTab === "spares"){
    const selected = sparedata.find(item => item.id === id);
    if(selected) setEditQty(selected.quantity.toString());
  }
  if(activeTab === "Components"){
    const selected = componentdata.find(item => item.id === id);
    if(selected) setEditQty(selected.quantity.toString());
  }
}


// Search highlights Text;
const highlightText = (text) => {
  if (!text) return "";
  const value = text.toString();
  if (!searchTerm) return value;
  const regex = new RegExp(`(${searchTerm})`, "gi");
  const parts = value.split(regex);
  return parts.map((part, i) =>
    part.toLowerCase() === searchTerm.toLowerCase()
      ? (
        <span key={i} className="bg-yellow-300 px-1 rounded">
          {part}
        </span>
      )
      : part
  );
};  

return (
<div className="min-h-screen">
{/* Header */}
<div className="flex items-center justify-between mb-6">
  {/* Left side */}
  <div className="flex items-center gap-6">
    {/* Back Button */}
    <button
      onClick={()=>navigate("/purchase")}
      className="flex items-center gap-2 px-4 py-2 border rounded-xl bg-white hover:bg-gray-50 text-[15px] font-medium"
    >
      <ArrowLeft size={16}/>
      Back
    </button>

    {/* HEADING */}
    <div>
      <h2 className="text-[24px] font-semibold text-[#101828]">
        Purchase Item Master
      </h2>
      <p className="text-[14px] text-[#667085] mt-1">
        Manage purchase items and inventory
      </p>
    </div>
  </div>

  <div className="flex items-center gap-4">
  
    <button 
      onClick={() => {
        setFormData({ itemName: '', hsnCode: '' });
        setShowform(true);
      }} 
      className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800"
    >
      <Plus size={16}/>
      Add Purchase
    </button>
  </div>
</div>

{/* Table */}
<div className="bg-white rounded-xl border h-[70vh] overflow-y-auto p-5">
  <table className="w-full">
    <thead className="sticky top-0 bg-white">
      <tr className="border-b border-gray-200">
        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">ID</th>
        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">NAME</th>
        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">HSN CODE</th>
        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">ACTIONS</th>
      </tr>
    </thead>
    <tbody>
      {activeTab === "spares" && sparedata.map((data) => (
        <tr key={data.id} className="border-b border-gray-100 hover:bg-gray-50">
          <td className="py-3 px-4 text-sm text-gray-900">{highlightText(data.id)}</td>
          <td className="py-3 px-4 text-sm font-medium text-gray-900">
            {highlightText(data.spare_name)}
          </td>
          <td className="py-3 px-4 text-sm text-gray-700">{data.hsn_code || 'N/A'}</td>
          <td className="py-3 px-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => { prefill(data.id); setEditOpen(true); }}
                className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
                title="Edit"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => deleteItem(data.id)}
                className="p-1 text-red-600 hover:text-red-800 transition-colors"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </td>
        </tr>
      ))}
      {activeTab === "Components" && componentdata.map((data) => (
        <tr key={data.id} className="border-b border-gray-100 hover:bg-gray-50">
          <td className="py-3 px-4 text-sm text-gray-900">{highlightText(data.id)}</td>
          <td className="py-3 px-4 text-sm font-medium text-gray-900">
            {highlightText(data.component_name)}
          </td>
          <td className="py-3 px-4 text-sm text-gray-700">{data.hsn_code || 'N/A'}</td>
          <td className="py-3 px-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => { prefill(data.id); setEditOpen(true); }}
                className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
                title="Edit"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => deleteItem(data.id)}
                className="p-1 text-red-600 hover:text-red-800 transition-colors"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </td>
        </tr>
      ))}
      
    </tbody>
  </table>
</div>

{/* Add New Item Form Modal */}
{showform && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
    <div className="bg-white w-[500px] rounded-2xl shadow-xl p-6 relative">
      {/* Close Button */}
      <button 
        onClick={() => setShowform(false)} 
        className="absolute right-4 top-4 text-gray-500 hover:text-black"
      >
        <X size={18}/>
      </button>

      {/* Title */}
      <h2 className="text-xl font-semibold text-gray-900">
        Add New Purchase Item
      </h2>
      <p className="text-sm text-gray-500 mt-1">
        Enter purchase item details below.
      </p>

      {/* Search Item (as per image) */}
      <div className="mt-5">
        <label className="text-sm font-medium">Search Item</label>
        <div className="flex items-center mt-1 border rounded-xl px-3 py-2 bg-gray-50">
          <Search size={16} className="text-gray-400"/>
          <input
            type="text"
            placeholder="Search existing items..."
            className="ml-2 w-full bg-transparent outline-none text-sm"
          />
        </div>
      </div>

      {/* Item Name */}
      <div className="mt-4">
        <label className="text-sm font-medium">
          Item Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter item name"
          value={formData.itemName}
          onChange={(e) => setFormData({...formData, itemName: e.target.value})}
          className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-gray-400"
        />
      </div>

      {/* HSN Code */}
      <div className="mt-4">
        <label className="text-sm font-medium">
          HSN Code <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter HSN code"
          value={formData.hsnCode}
          onChange={(e) => setFormData({...formData, hsnCode: e.target.value})}
          maxLength="6"
          className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-gray-400"
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => setShowform(false)}
          className="px-4 py-2 rounded-lg border text-sm hover:bg-gray-50"
        >
          Cancel
        </button>
        <button 
          onClick={saveNewItem}
          className="px-4 py-2 rounded-lg bg-black text-white text-sm hover:bg-gray-800"
        >
          Save Item
        </button>
      </div>
    </div>
  </div>
)}

{/* Edit Quantity Modal */}
{editOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 overflow-y-auto">
    <div className="bg-white w-[400px] rounded-xl shadow-lg p-6">
      <div className="flex justify-between mb-4">
        <div>
          <h2 className="font-semibold text-lg">Edit Quantity</h2>
          <p className="text-sm text-gray-500">Update the stock quantity for this item.</p>
        </div>
        <button onClick={() => setEditOpen(false)} className="text-gray-400 hover:text-gray-600">
          <X size={18} />
        </button>
      </div>

      <label className="text-sm font-medium text-gray-700">Quantity</label>
      <input
        type="number"
        value={editQty}
        onChange={(e) => setEditQty(e.target.value)}
        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
      />

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => setEditOpen(false)}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
        >
          Cancel
        </button>
        <button
          onClick={updateqty}
          className="px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-gray-800"
        >
          Update
        </button>
      </div>
    </div>
  </div>
)}

</div>
 );
};

export default Stock;