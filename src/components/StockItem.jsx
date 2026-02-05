import React, { useState } from 'react';
import { Edit2, Check, X, AlertCircle, Trash2 } from 'lucide-react';

const StockItem = ({ item, onUpdate, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(item.quantity);

    const handleSave = () => {
        onUpdate(item.id, Number(editValue));
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditValue(item.quantity);
        setIsEditing(false);
    };

    const isLowStock = item.quantity === 0 || item.status === 'Habis';

    return (
        <div className={`relative overflow-hidden group rounded-xl p-4 transition-all duration-300 border backdrop-blur-md 
      ${isLowStock
                ? 'bg-red-50/80 border-red-200 hover:shadow-red-100'
                : 'bg-white/80 border-white/50 hover:shadow-lg hover:shadow-blue-50/50 hover:-translate-y-1'}`}>

            {/* Background decoration */}
            <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 
        ${isLowStock ? 'bg-red-500' : 'bg-blue-500'}`} />

            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <span className={`text-xs font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full 
            ${isLowStock ? 'bg-red-100 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                        {item.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-800 mt-2">{item.name}</h3>

                    {item.status && item.status !== 'Habis' && (
                        <p className="text-sm text-gray-500 italic">{item.status}</p>
                    )}
                    <p className="text-xs text-gray-400 mt-1">Update: {item.lastUpdated}</p>
                </div>

                {isLowStock && (
                    <AlertCircle className="text-red-500 w-5 h-5" />
                )}
            </div>

            <div className="mt-4 flex items-end justify-between">
                <div className="flex-1">
                    {isEditing ? (
                        <div className="flex items-center gap-2">
                            <input
                                type="number"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                className="w-20 px-2 py-1 text-lg font-bold border-b-2 border-blue-500 focus:outline-none bg-transparent"
                                autoFocus
                            />
                            <span className="text-sm text-gray-500">{item.unit}</span>
                        </div>
                    ) : (
                        <div className="flex items-baseline gap-1">
                            <span className={`text-2xl font-bold ${isLowStock ? 'text-red-600' : 'text-gray-800'}`}>
                                {item.quantity}
                            </span>
                            <span className="text-sm text-gray-600">{item.unit}</span>
                        </div>
                    )}
                </div>

                <div className="flex gap-2">
                    {isEditing ? (
                        <>
                            <button
                                onClick={handleSave}
                                className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors"
                            >
                                <Check size={18} />
                            </button>
                            <button
                                onClick={handleCancel}
                                className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={() => setIsEditing(true)}
                                className="p-2 rounded-lg bg-gray-100 text-gray-600 opacity-0 group-hover:opacity-100 transition-all hover:bg-blue-100 hover:text-blue-600"
                            >
                                <Edit2 size={18} />
                            </button>
                            <button
                                onClick={() => onDelete(item.id)}
                                className="p-2 rounded-lg bg-gray-100 text-gray-600 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-100 hover:text-red-600"
                            >
                                <Trash2 size={18} />
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StockItem;
