/**
 * js/reports.js - Responsive Financial Dashboard
 */
const menuReference = [
    { name: 'Nasi Lemak Special', price: 15000, cost: 8000 },
    { name: 'Sandwich Toast', price: 12000, cost: 6000 },
    { name: 'Kopi Susu Peach', price: 10000, cost: 4000 },
    { name: 'Bubur Ayam Budget', price: 8000, cost: 3500 },
    { name: 'Es Teh Manis', price: 5000, cost: 1500 },
    { name: 'Croissant Doodle', price: 18000, cost: 9000 }
];

async function initReportsModule() {
    const area = document.getElementById('contentArea');
    area.innerHTML = `<div class="p-10 text-center animate-pulse text-peach-main font-bold">Menganalisis Data...</div>`;

    const data = await API.fetchData();
    if (!data) return;

    let totalSales = 0, totalCogs = 0;
    data.transactions.forEach(t => {
        const qty = Number(t[2]), total = Number(t[4]);
        totalSales += total;
        const ref = menuReference.find(m => m.name.toLowerCase() === t[1].toLowerCase());
        if(ref) totalCogs += (ref.cost * qty);
    });

    const totalExp = data.expenses.reduce((a, c) => a + Number(c[2]), 0);
    const profit = totalSales - totalCogs - totalExp;

    area.innerHTML = `
        <div class="space-y-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div class="bg-white p-5 rounded-[2rem] border-b-4 border-green-400 shadow-sm">
                    <p class="text-[10px] font-black text-gray-400 uppercase">Penjualan</p>
                    <h3 class="text-xl font-black text-gray-700">Rp ${totalSales.toLocaleString()}</h3>
                </div>
                <div class="bg-white p-5 rounded-[2rem] border-b-4 border-orange-400 shadow-sm">
                    <p class="text-[10px] font-black text-gray-400 uppercase">Modal Terjual</p>
                    <h3 class="text-xl font-black text-gray-700">Rp ${totalCogs.toLocaleString()}</h3>
                </div>
                <div class="bg-white p-5 rounded-[2rem] border-b-4 border-red-400 shadow-sm">
                    <p class="text-[10px] font-black text-gray-400 uppercase">Pembelian</p>
                    <h3 class="text-xl font-black text-gray-700">Rp ${totalExp.toLocaleString()}</h3>
                </div>
                <div class="bg-peach-main p-5 rounded-[2rem] shadow-lg text-white">
                    <p class="text-[10px] font-black text-white/80 uppercase">Laba Bersih</p>
                    <h3 class="text-xl font-black">Rp ${profit.toLocaleString()}</h3>
                </div>
            </div>

            <div class="bg-white rounded-[2rem] border border-peach overflow-hidden">
                <div class="p-4 bg-orange-50 font-bold text-peach-dark text-sm uppercase">Price List & Margin</div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left text-xs">
                        <thead>
                            <tr class="border-b border-peach">
                                <th class="p-4">Item</th>
                                <th class="p-4">Jual</th>
                                <th class="p-4">Modal</th>
                                <th class="p-4">Margin</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-orange-50">
                            ${menuReference.map(m => `
                                <tr>
                                    <td class="p-4 font-bold text-gray-700">${m.name}</td>
                                    <td class="p-4">Rp ${m.price.toLocaleString()}</td>
                                    <td class="p-4 text-orange-400 font-bold">Rp ${m.cost.toLocaleString()}</td>
                                    <td class="p-4 text-green-500 font-black">Rp ${(m.price-m.cost).toLocaleString()}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    lucide.createIcons();
}