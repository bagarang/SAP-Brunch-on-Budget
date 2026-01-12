/**
 * js/sales.js - Modul Penjualan Super Fast Batch
 */
const menuItems = [
    { id: 1, name: 'Nasi Lemak Special', price: 15000, icon: '🍛' },
    { id: 2, name: 'Sandwich Toast', price: 12000, icon: '🥪' },
    { id: 3, name: 'Kopi Susu Peach', price: 10000, icon: '☕' },
    { id: 4, name: 'Bubur Ayam Budget', price: 8000, icon: '🥣' },
    { id: 5, name: 'Es Teh Manis', price: 5000, icon: '🍹' },
    { id: 6, name: 'Croissant Doodle', price: 18000, icon: '🥐' }
];

let cart = [];

function initSalesModule() {
    const contentArea = document.getElementById('contentArea');
    contentArea.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
            <div class="lg:col-span-2">
                <h2 class="text-xl font-bold text-gray-700 mb-4">Pilih Menu 🥗</h2>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    ${menuItems.map(item => `
                        <div onclick="addToCart(${item.id})" class="cursor-pointer bg-white p-4 rounded-[2rem] border-2 border-transparent hover:border-peach-main transition-all shadow-sm text-center active:scale-95">
                            <div class="text-3xl mb-1">${item.icon}</div>
                            <div class="font-bold text-gray-700 text-xs">${item.name}</div>
                            <div class="text-peach-dark font-black text-sm">Rp ${item.price.toLocaleString()}</div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="bg-white rounded-[2.5rem] p-6 shadow-xl border border-peach h-fit sticky top-6">
                <h2 class="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2"><i data-lucide="shopping-cart"></i> Keranjang</h2>
                <div id="cartItems" class="space-y-3 mb-6 max-h-60 overflow-y-auto pr-2 min-h-[80px]"></div>

                <div class="border-t-2 border-dashed border-peach pt-4">
                    <p class="text-[10px] font-black text-gray-400 uppercase">Total Bayar:</p>
                    <div class="text-3xl font-black text-gray-800 mb-4" id="totalPriceDisplay">Rp 0</div>
                    <button onclick="processTransaction()" id="btnCheckout" class="w-full bg-peach-main text-white py-4 rounded-2xl font-black shadow-lg hover:bg-orange-500 transition-all flex justify-center items-center gap-2">
                        <i data-lucide="check-circle"></i> PROSES TRANSAKSI
                    </button>
                </div>
            </div>
        </div>
    `;
    renderCart();
    lucide.createIcons();
}

function addToCart(id) {
    const item = menuItems.find(m => m.id === id);
    const exist = cart.find(c => c.id === id);
    if (exist) exist.qty++; else cart.push({...item, qty: 1});
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cartItems');
    const totalDisplay = document.getElementById('totalPriceDisplay');
    if (cart.length === 0) {
        container.innerHTML = `<p class="text-gray-300 text-center py-6 italic text-xs">Keranjang kosong</p>`;
        totalDisplay.innerText = "Rp 0";
        return;
    }
    let total = 0;
    container.innerHTML = cart.map((item, i) => {
        total += (item.price * item.qty);
        return `<div class="flex justify-between items-center bg-peach-soft p-3 rounded-2xl">
            <div class="text-[11px] font-bold text-gray-600">${item.qty}x ${item.name}</div>
            <div class="flex items-center gap-2">
                <span class="text-xs font-black">Rp ${(item.price * item.qty).toLocaleString()}</span>
                <button onclick="cart.splice(${i},1);renderCart()" class="text-red-400"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
        </div>`;
    }).join('');
    totalDisplay.innerText = `Rp ${total.toLocaleString()}`;
    lucide.createIcons();
}

async function processTransaction() {
    if (cart.length === 0) return;
    const btn = document.getElementById('btnCheckout');
    btn.disabled = true;
    btn.innerText = "Mengirim Pesanan...";

    // DATA DIKUMPULKAN DALAM SATU ARRAY (BATCH)
    const payload = {
        action: 'addBulkTransaction',
        items: cart.map(item => ({
            name: item.name,
            qty: item.qty,
            price: item.price,
            total: item.price * item.qty
        }))
    };

    const result = await API.post(payload); // Hanya 1 kali pengiriman!

    if (result.status === 'success') {
        alert('✅ Transaksi Berhasil Disimpan!');
        cart = [];
        renderCart();
    } else {
        alert('❌ Gagal menyimpan transaksi.');
    }
    btn.disabled = false;
    btn.innerHTML = `<i data-lucide="check-circle"></i> PROSES TRANSAKSI`;
    lucide.createIcons();
}
