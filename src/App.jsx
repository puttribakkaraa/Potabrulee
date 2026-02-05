import React, { useState, useEffect } from 'react';
import StockList from './components/StockList';
import { initialStockData } from './data/initialData';

function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('stockData');
    return saved ? JSON.parse(saved) : initialStockData;
  });

  useEffect(() => {
    localStorage.setItem('stockData', JSON.stringify(items));
  }, [items]);

  const getToday = () => new Date().toISOString().split('T')[0];

  const handleUpdateStock = (id, newQuantity) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id
          ? {
            ...item,
            quantity: newQuantity,
            status: newQuantity === 0 ? 'Habis' : item.status,
            lastUpdated: getToday()
          }
          : item
      )
    );
  };

  const handleAddItem = (newItem) => {
    setItems(prevItems => [
      {
        ...newItem,
        id: Date.now(),
        lastUpdated: getToday()
      },
      ...prevItems
    ]);
  };

  const handleDeleteItem = (id) => {
    if (window.confirm('Yakin ingin menghapus item ini?')) {
      setItems(prevItems => prevItems.filter(item => item.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 via-transparent to-purple-50 pointer-events-none" />

      <main className="relative z-10 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-2">
            Stok Bahan Potabrulee
          </h1>
          <div className="h-1 w-24 bg-blue-500 mx-auto rounded-full" />
        </header>

        <StockList
          items={items}
          onUpdateStock={handleUpdateStock}
          onAddItem={handleAddItem}
          onDeleteItem={handleDeleteItem}
        />
      </main>
    </div>
  );
}

export default App;
