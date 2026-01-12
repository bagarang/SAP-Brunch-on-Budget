/**
 * js/users.js - Manajemen User Admin (Updated with Create Feature)
 */

async function initUsersModule() {
    const contentArea = document.getElementById('contentArea');
    contentArea.innerHTML = `<div class="text-center p-10 font-bold text-peach-dark animate-pulse">Memuat Database Pengguna...</div>`;

    const data = await API.fetchData();
    if (!data) return;

    contentArea.innerHTML = `
        <div class="space-y-6 animate-fade-in">
            <div class="flex justify-between items-center">
                <h2 class="text-2xl font-bold text-gray-700">Daftar Pengguna 👥</h2>
                <button onclick="showUserModal()" class="bg-peach-main text-white px-5 py-2 rounded-xl font-bold shadow-md hover:bg-peach-dark transition flex items-center space-x-2 text-sm">
                    <i data-lucide="user-plus" class="w-4 h-4"></i>
                    <span>Tambah Staf Baru</span>
                </button>
            </div>

            <div class="bg-white rounded-3xl shadow-sm border border-peach overflow-hidden">
                <table class="w-full text-left">
                    <thead class="bg-orange-50 text-peach-dark uppercase text-[10px] font-black tracking-widest">
                        <tr>
                            <th class="p-4">Username</th>
                            <th class="p-4">Hak Akses / Role</th>
                            <th class="p-4">Status</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${data.users.map(u => `
                            <tr class="hover:bg-orange-50 transition">
                                <td class="p-4 font-bold text-gray-700">${u[0]}</td>
                                <td class="p-4">
                                    <span class="px-3 py-1 rounded-full ${u[2] === 'admin' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-peach-dark'} text-[10px] font-black uppercase border border-current">
                                        ${u[2]}
                                    </span>
                                </td>
                                <td class="p-4 text-xs text-green-500 font-bold">● Aktif</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <div id="userModal" class="fixed inset-0 bg-black/50 hidden flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div class="bg-white w-full max-w-sm rounded-[2.5rem] p-8 shadow-2xl border-t-8 border-peach-main animate-bounce-in">
                <div class="text-center mb-6">
                    <div class="text-4xl mb-2">👤</div>
                    <h3 class="text-xl font-bold text-gray-700">Registrasi Staf Baru</h3>
                    <p class="text-xs text-gray-400">Pastikan data yang diinput sudah benar</p>
                </div>
                
                <form id="addUserForm" class="space-y-4">
                    <input type="text" id="newUsername" placeholder="Username" class="w-full p-4 rounded-2xl bg-gray-50 border border-peach outline-none focus:ring-2 focus:ring-peach-main" required>
                    <input type="password" id="newPassword" placeholder="Password" class="w-full p-4 rounded-2xl bg-gray-50 border border-peach outline-none focus:ring-2 focus:ring-peach-main" required>
                    <select id="newRole" class="w-full p-4 rounded-2xl bg-gray-50 border border-peach outline-none font-bold text-gray-600">
                        <option value="kasir">KASIR</option>
                        <option value="admin">ADMIN</option>
                    </select>
                    
                    <div class="flex gap-2 pt-4">
                        <button type="button" onclick="closeUserModal()" class="flex-1 bg-gray-100 text-gray-500 py-4 rounded-2xl font-bold hover:bg-gray-200 transition">Batal</button>
                        <button type="submit" class="flex-[2] bg-peach-main text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-peach-dark transition">Simpan Data</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    lucide.createIcons();
    setupAddUserListener();
}

function showUserModal() { document.getElementById('userModal').classList.remove('hidden'); }
function closeUserModal() { document.getElementById('userModal').classList.add('hidden'); }

function setupAddUserListener() {
    const form = document.getElementById('addUserForm');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            btn.disabled = true; btn.innerText = "Menyimpan...";

            const payload = {
                action: 'addUser',
                username: document.getElementById('newUsername').value,
                password: document.getElementById('newPassword').value,
                role: document.getElementById('newRole').value
            };

            const result = await API.saveUser(payload);
            if (result.status === 'success') {
                alert('🎉 Sukses! User baru telah didaftarkan.');
                closeUserModal();
                initUsersModule(); // Refresh daftar user
            } else {
                alert('Gagal menambah user.');
                btn.disabled = false; btn.innerText = "Simpan Data";
            }
        });
    }
}