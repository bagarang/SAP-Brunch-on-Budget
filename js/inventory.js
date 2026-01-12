/**
 * js/inventory.js - Mobile Friendly Inventory
 */
async function initInventoryModule() {
    const area = document.getElementById('contentArea');
    area.innerHTML = `<div class="p-10 text-center animate-pulse text-peach-main font-bold">Sinkronisasi Stok...</div>`;

    const data = await API.fetchData();
    if (!data) return;

    area.innerHTML = `
        <div class="space-y-6">
            <div class="flex justify-between items-center">
                <h2 class="text-xl font-black text-gray-700">Stok Bahan Baku</h2>
                <button onclick="showPurchaseForm()" class="bg-peach-main text-white p-3 rounded-2xl shadow-lg"><i data-lucide="plus"></i></button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                ${data.inventory.map(item => `
                    <div class="bg-white p-5 rounded-[2rem] border border-peach shadow-sm flex justify-between items-center">
                        <div>
                            <p class="text-[10px] font-black text-gray-400 uppercase">${item[2]}</p>
                            <h3 class="font-bold text-gray-700">${item[0]}</h3>
                        </div>
                        <div class="text-right">
                            <span class="text-2xl font-black text-peach-dark">${item[1]}</span>
                            <div class="text-[9px] font-bold ${Number(item[1]) < 10 ? 'text-red-500' : 'text-green-500'} uppercase">
                                ${Number(item[1]) < 10 ? 'Hampir Habis' : 'Stok Aman'}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>

        <div id="purchaseModal" class="fixed inset-0 bg-black/50 hidden z-50 flex items-center justify-center p-4">
            <div class="bg-white w-full max-w-sm rounded-[2.5rem] p-8 shadow-2xl border-t-8 border-peach-main">
                <h3 class="text-xl font-bold mb-6">Restock Bahan</h3>
                <form id="purchaseForm" class="space-y-4">
                    <select id="buyItemName" class="w-full p-4 rounded-2xl bg-gray-50 border border-peach">
                        ${data.inventory.map(i => `<option value="${i[0]}">${i[0]}</option>`).join('')}
                    </select>
                    <input type="number" id="buyQty" placeholder="Jumlah" class="w-full p-4 rounded-2xl bg-gray-50 border border-peach" required>
                    <input type="number" id="buyCost" placeholder="Total Harga" class="w-full p-4 rounded-2xl bg-gray-50 border border-peach" required>
                    <div class="flex gap-2 pt-4">
                        <button type="button" onclick="closePurchaseModal()" class="flex-1 text-gray-400 font-bold">Batal</button>
                        <button type="submit" class="flex-1 bg-peach-main text-white py-4 rounded-2xl font-bold">Simpan</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    lucide.createIcons();
    setupPurchaseListener();
}

function showPurchaseForm() { document.getElementById('purchaseModal').classList.remove('hidden'); }
function closePurchaseModal() { document.getElementById('purchaseModal').classList.add('hidden'); }

function setupPurchaseListener() {
    document.getElementById('purchaseForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = {
            action: 'addExpense',
            item_name: document.getElementById('buyItemName').value,
            qty: Number(document.getElementById('buyQty').value),
            cost: Number(document.getElementById('buyCost').value)
        };
        await API.post(payload);
        alert('Stok Berhasil Ditambah!');
        closePurchaseModal();
        initInventoryModule();
    });
}