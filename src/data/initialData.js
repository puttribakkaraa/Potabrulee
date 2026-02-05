const getToday = () => new Date().toISOString().split('T')[0];

export const initialStockData = [
    { id: 1, name: "🥔 Kentang", quantity: 10, unit: "", category: "Bahan Dasar", status: "Mentah", lastUpdated: getToday() },
    { id: 2, name: "🍠 Ubi", quantity: 15, unit: "", category: "Bahan Dasar", status: "Mentah", lastUpdated: getToday() },
    { id: 3, name: "Fresh Milk", quantity: 2, unit: "kotak", category: "Bahan Tambahan", lastUpdated: getToday() },
    { id: 4, name: "Keju Spredy", quantity: 7, unit: "kotak", category: "Bahan Tambahan", lastUpdated: getToday() },
    { id: 5, name: "Powder Keju", quantity: 1, unit: "sachet", category: "Bumbu", lastUpdated: getToday() },
    { id: 6, name: "Keju Cheadar", quantity: 2, unit: "kotak", category: "Bahan Tambahan", lastUpdated: getToday() },
    { id: 7, name: "Falmia Butter", quantity: 1, unit: "pack", category: "Bahan Tambahan", lastUpdated: getToday() },
    { id: 8, name: "Pewarna Orange", quantity: 1, unit: "", category: "Bahan Tambahan", lastUpdated: getToday() },
    { id: 9, name: "Kuning Muda", quantity: 2, unit: "", category: "Bahan Tambahan", lastUpdated: getToday() },
    { id: 10, name: "Tepung Terigu", quantity: 500, unit: "gr", category: "Bahan Dasar", lastUpdated: getToday() },
    { id: 11, name: "Tepung Maizena", quantity: 250, unit: "gr", category: "Bahan Dasar", lastUpdated: getToday() },
    { id: 12, name: "Garam", quantity: 1, unit: "sachet", category: "Bumbu", lastUpdated: getToday() },
    { id: 13, name: "Origano", quantity: 100, unit: "gr", category: "Bumbu", lastUpdated: getToday() },
    { id: 14, name: "Garlic Powder", quantity: 500, unit: "gr", category: "Bumbu", lastUpdated: getToday() },
    { id: 15, name: "Smoke Beef", quantity: 11, unit: "pack", category: "Isian", lastUpdated: getToday() },
    { id: 16, name: "Sausage", quantity: 3, unit: "pack", category: "Isian", lastUpdated: getToday() },
    { id: 17, name: "Mozzarella", quantity: 37, unit: "kotak slice", category: "Isian", lastUpdated: getToday() },
    { id: 18, name: "Dusbox", quantity: 2, unit: "pack", category: "Perlengkapan", lastUpdated: getToday() },
    { id: 19, name: "Sendok", quantity: 1, unit: "pack", category: "Perlengkapan", lastUpdated: getToday() },
    { id: 20, name: "Aluminium Foil", quantity: 0, unit: "", category: "Perlengkapan", status: "Habis", lastUpdated: getToday() },
];
