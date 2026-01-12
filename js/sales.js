/**
 * js/sales.js - Modul Penjualan Brunch on Budget (Updated UI)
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
                <h2 class="text-xl font-bold text-gray-700 mb-4">Pilih Menu Makanan 🥗</h2>
                <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                    ${menuItems.map(item => `
                        <div onclick="addToCart(${item.id})" class="cursor-pointer bg-white p-4 rounded-3xl border-2 border-transparent hover:border-peach-main transition-all shadow-sm text-center group active:scale-95">
                            <div class="text-4xl mb-2 group-hover:scale-110 transition-transform">${item.icon}</div>
                            <div class="font-bold text-gray-700 text-sm">${item.name}</div>
                            <div class="text-peach-dark font-black">Rp ${item.price.toLocaleString()}</div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="bg-white rounded-[2rem] p-6 shadow-xl border border-peach h-fit sticky top-6">
                <div class="flex items-center space-x-2 mb-6 border-b border-orange-50 pb-4">
                    <i data-lucide="shopping-cart" class="text-peach-main"></i>
                    <h2 class="text-xl font-bold text-gray-700">Tagihan Kasir</h2>
                </div>
                
                <div id="cartItems" class="space-y-3 mb-6 max-h-60 overflow-y-auto pr-2 min-h-[100px]">
                    </div>

                <div class="border-t-4 border-double border-peach pt-4 space-y-4">
                    <div class="bg-orange-50 p-4 rounded-2xl">
                        <p class="text-xs font-bold text-peach-dark uppercase tracking-widest mb-1">Total yang harus dibayar:</p>
                        <div class="text-3xl font-black text-gray-800" id="totalPriceDisplay">Rp 0</div>
                    </div>
                    
                    <button onclick="processTransaction()" id="btnCheckout" class="w-full bg-peach-main text-white py-4 rounded-2xl font-black text-lg shadow-lg hover:bg-orange-500 transition-all flex justify-center items-center space-x-2 disabled:opacity-50">
                        <i data-lucide="banknote"></i>
                        <span>PROSES TRANSAKSI</span>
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
    const existing = cart.find(c => c.id === id);
    if (existing) { existing.qty += 1; } else { cart.push({ ...item, qty: 1 }); }
    renderCart();
}

function renderCart() {
    const cartContainer = document.getElementById('cartItems');
    const totalDisplay = document.getElementById('totalPriceDisplay');
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `<div class="flex flex-col items-center justify-center py-8 text-gray-300 italic text-sm"><i data-lucide="info" class="mb-2"></i> Belum ada pesanan</div>`;
        totalDisplay.innerText = `Rp 0`;
        lucide.createIcons();
        return;
    }

    let total = 0;
    cartContainer.innerHTML = cart.map((item, index) => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        return `
            <div class="flex justify-between items-center bg-peach-soft p-3 rounded-2xl animate-fade-in">
                <div class="flex-1">
                    <div class="font-bold text-gray-700 text-xs">${item.name}</div>
                    <div class="text-[10px] text-gray-500 font-bold">${item.qty} x Rp ${item.price.toLocaleString()}</div>
                </div>
                <div class="text-right flex items-center gap-3">
                    <span class="font-black text-peach-dark text-xs">Rp ${subtotal.toLocaleString()}</span>
                    <button onclick="removeFromCart(${index})" class="text-red-400 hover:text-red-600 transition">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    totalDisplay.innerText = `Rp ${total.toLocaleString()}`;
    lucide.createIcons();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

async function processTransaction() {
    if (cart.length === 0) return;
    const totalText = document.getElementById('totalPriceDisplay').innerText;
    
    if(!confirm(`Konfirmasi Pembayaran:\nTotal: ${totalText}\n\nLanjutkan?`)) return;

    const btn = document.getElementById('btnCheckout');
    btn.disabled = true;
    btn.innerText = "Menyimpan Ke Cloud...";

    for (const item of cart) {
        await API.saveTransaction({
            item_name: item.name,
            qty: item.qty,
            price: item.price,
            total: item.price * item.qty
        });
    }

    alert('✅ Berhasil!\nTransaksi telah tercatat di sistem.');
    cart = [];
    renderCart();
    btn.disabled = false;
    btn.innerHTML = `<i data-lucide="banknote"></i><span>PROSES TRANSAKSI</span>`;
    lucide.createIcons();
}