/**
 * js/reports.js - Dashboard Admin Terpadu (V5)
 * Fitur: Tab Penjualan, Tab Pembelian, & Ringkasan Laba Rugi
 */

const menuReference = [
    { name: 'Nasi Lemak Special', price: 15000, cost: 8000 },
    { name: 'Sandwich Toast', price: 12000, cost: 6000 },
    { name: 'Kopi Susu Peach', price: 10000, cost: 4000 },
    { name: 'Bubur Ayam Budget', price: 8000, cost: 3500 },
    { name: 'Es Teh Manis', price: 5000, cost: 1500 },
    { name: 'Croissant Doodle', price: 18000, cost: 9000 }
];

let activeTab = 'summary'; // Default tab

async function initReportsModule() {
    renderReportShell();
    await refreshReportData();
}

/**
 * Merender Kerangka Tab Dashboard
 */
function renderReportShell() {
    const area = document.getElementById('contentArea');
    area.innerHTML = `
        <div class="space-y-6 animate-fade-in">
            <div class="flex overflow-x-auto pb-2 gap-2 no-scrollbar border-b border-peach">
                <button onclick="switchTab('summary')" id="tab-summary" class="tab-btn active-report-tab">Ringkasan</button>
                <button onclick="switchTab('sales')" id="tab-sales" class="tab-btn">Penjualan Harian</button>
                <button onclick="switchTab('purchases')" id="tab-purchases" class="tab-btn">Pembelian Stok</button>
                <button onclick="switchTab('pricelist')" id="tab-pricelist" class="tab-btn">Price List</button>
            </div>

            <div id="tabContainer" class="min-h-[300px]">
                <div class="p-10 text-center animate-pulse text-peach-main font-bold text-sm">Menghubungkan ke Database...</div>
            </div>
        </div>

        <style>
            .tab-btn { 
                padding: 10px 20px; 
                border-radius: 15px 15px 0 0; 
                font-size: 12px; 
                font-weight: 800; 
                text-transform: uppercase; 
                color: #A0AEC0; 
                white-space: nowrap;
                transition: 0.3s;
            }
            .active-report-tab { 
                background-color: #FFB380; 
                color: white; 
            }
            .no-scrollbar::-webkit-scrollbar { display: none; }
        </style>
    `;
    lucide.createIcons();
}

async function switchTab(tab) {
    activeTab = tab;
    // Update UI Tombol
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active-report-tab'));
    document.getElementById(`tab-${tab}`).classList.add('active-report-tab');
    
    await refreshReportData();
}

async function refreshReportData() {
    const container = document.getElementById('tabContainer');
    const data = await API.fetchData();
    if (!data) return;

    if (activeTab === 'summary') {
        renderSummaryTab(container, data);
    } else if (activeTab === 'sales') {
        renderSalesTab(container, data.transactions);
    } else if (activeTab === 'purchases') {
        renderPurchasesTab(container, data.expenses);
    } else if (activeTab === 'pricelist') {
        renderPriceListTab(container);
    }
    lucide.createIcons();
}

/**
 * TAB 1: RINGKASAN LABA RUGI
 */
function renderSummaryTab(container, data) {
    let totalSales = 0, totalCogs = 0;
    data.transactions.forEach(t => {
        totalSales += Number(t[4]);
        const ref = menuReference.find(m => m.name.toLowerCase() === t[1].toLowerCase());
        if(ref) totalCogs += (ref.cost * Number(t[2]));
    });
    const totalExp = data.expenses.reduce((a, c) => a + Number(c[2]), 0);
    const netProfit = totalSales - totalCogs - totalExp;

    container.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
            <div class="bg-white p-6 rounded-[2rem] border-b-4 border-green-400 shadow-sm">
                <p class="text-[10px] font-black text-gray-400 uppercase mb-1">Total Omzet</p>
                <h3 class="text-xl font-black text-gray-800">Rp ${totalSales.toLocaleString()}</h3>
            </div>
            <div class="bg-white p-6 rounded-[2rem] border-b-4 border-orange-300 shadow-sm">
                <p class="text-[10px] font-black text-gray-400 uppercase mb-1">Modal Produk</p>
                <h3 class="text-xl font-black text-gray-800">Rp ${totalCogs.toLocaleString()}</h3>
            </div>
            <div class="bg-white p-6 rounded-[2rem] border-b-4 border-red-400 shadow-sm">
                <p class="text-[10px] font-black text-gray-400 uppercase mb-1">Beban Pembelian</p>
                <h3 class="text-xl font-black text-gray-800">Rp ${totalExp.toLocaleString()}</h3>
            </div>
            <div class="bg-peach-main p-6 rounded-[2rem] shadow-lg text-white">
                <p class="text-[10px] font-black text-white/80 uppercase mb-1">Keuntungan Bersih</p>
                <h3 class="text-xl font-black italic">Rp ${netProfit.toLocaleString()}</h3>
            </div>
        </div>
    `;
}

/**
 * TAB 2: PENJUALAN HARIAN
 */
function renderSalesTab(container, transactions) {
    container.innerHTML = `
        <div class="bg-white rounded-[2rem] border border-peach overflow-hidden animate-fade-in">
            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                    <thead class="bg-orange-50 text-peach-dark font-black uppercase">
                        <tr>
                            <th class="p-4">Waktu</th>
                            <th class="p-4">Menu</th>
                            <th class="p-4">Qty</th>
                            <th class="p-4">Total</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-orange-50">
                        ${transactions.reverse().map(t => `
                            <tr class="hover:bg-orange-50/50">
                                <td class="p-4 text-gray-400">${t[0].split(' ')[0]}</td>
                                <td class="p-4 font-bold text-gray-700">${t[1]}</td>
                                <td class="p-4">${t[2]}</td>
                                <td class="p-4 font-black text-green-500">Rp ${Number(t[4]).toLocaleString()}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

/**
 * TAB 3: PEMBELIAN / MODAL STOK
 */
function renderPurchasesTab(container, expenses) {
    container.innerHTML = `
        <div class="bg-white rounded-[2rem] border border-peach overflow-hidden animate-fade-in">
            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                    <thead class="bg-orange-50 text-peach-dark font-black uppercase">
                        <tr>
                            <th class="p-4">Tanggal</th>
                            <th class="p-4">Bahan Baku</th>
                            <th class="p-4">Biaya</th>
                            <th class="p-4">Status</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-orange-50">
                        ${expenses.reverse().map(e => `
                            <tr class="hover:bg-orange-50/50">
                                <td class="p-4 text-gray-400">${e[0].split(' ')[0]}</td>
                                <td class="p-4 font-bold text-gray-700">${e[1]}</td>
                                <td class="p-4 font-black text-red-500">Rp ${Number(e[2]).toLocaleString()}</td>
                                <td class="p-4"><span class="bg-red-50 text-red-500 px-2 py-1 rounded-md font-bold text-[9px]">DIKELUARKAN</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

/**
 * TAB 4: PRICE LIST
 */
function renderPriceListTab(container) {
    container.innerHTML = `
        <div class="bg-white rounded-[2rem] border border-peach overflow-hidden animate-fade-in">
            <table class="w-full text-left text-xs">
                <thead class="bg-orange-50 text-peach-dark font-black uppercase">
                    <tr><th class="p-4">Menu</th><th class="p-4">Harga Jual</th><th class="p-4">Harga Modal</th><th class="p-4">Laba/Unit</th></tr>
                </thead>
                <tbody class="divide-y divide-orange-50">
                    ${menuReference.map(m => `
                        <tr>
                            <td class="p-4 font-bold text-gray-700">${m.name}</td>
                            <td class="p-4 font-bold">Rp ${m.price.toLocaleString()}</td>
                            <td class="p-4 text-orange-400 font-bold">Rp ${m.cost.toLocaleString()}</td>
                            <td class="p-4 text-green-500 font-black italic">Rp ${(m.price - m.cost).toLocaleString()}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}
