import React from "react";
import { Box, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ModuleCard = ({ title, subtitle, icon: Icon, bgColor, iconColor, onClick }) => {
    return (
        <div onClick={onClick} className="max-w-xl flex items-center gap-1 p-6 bg-white border rounded-xl shadow-sm cursor-pointer">
            <div className={`w-14 h-14 flex items-center justify-center rounded-xl ${bgColor}`}>
                <Icon size={26} className={iconColor} />
            </div>
            <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm text-gray-500">{subtitle}</p>
            </div>
        </div>
    );
};

const ProductionHome = () => {
    const navigate = useNavigate();

    const modules = [
        {
            title: "PRO ENTRY",
            subtitle: "Main PCB inventory",
            icon: Box,
            bgColor: "bg-blue-50",
            iconColor: "text-blue-600",
            action: () => navigate("/production/entry"),
        },
        {
            title: "STOCK",
            subtitle: "STOCK VIEW",
            icon: RefreshCw,
            bgColor: "bg-green-50",
            iconColor: "text-green-600",
            action: () => navigate("/production/pstock"),
        },
    ];

    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">Production Module</h1>

            <div className="grid md:grid-cols-2 gap-6">
                {modules.map((mod, i) => (
                    <ModuleCard key={i} {...mod} onClick={mod.action} />
                ))}
            </div>
        </div>
    );
};

export default ProductionHome;