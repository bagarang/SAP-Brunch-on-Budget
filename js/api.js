/**
 * js/api.js - Bridge dengan Smart Caching
 */
const API_URL = 'https://script.google.com/macros/s/AKfycbzYuiEZPOqCpU8JdjkN6f3mx7xy_6znzPYBIqit1B1gpso97XxaoZXWJDGurWQJy98_/exec'; 

let dataCache = null;
let lastFetch = 0;

const API = {
    async login(u, p) {
        const res = await fetch(`${API_URL}?action=login&username=${u}&password=${p}`);
        return await res.json();
    },

    async fetchData(force = false) {
        const now = Date.now();
        // Gunakan cache jika data belum berumur 30 detik
        if (!force && dataCache && (now - lastFetch < 30000)) {
            return dataCache;
        }
        try {
            const res = await fetch(`${API_URL}?action=getData`);
            dataCache = await res.json();
            lastFetch = now;
            return dataCache;
        } catch (e) { return null; }
    },

    async post(payload) {
        const res = await fetch(API_URL, { method: 'POST', body: JSON.stringify(payload) });
        dataCache = null; // Reset cache karena data berubah
        return await res.json();
    }

};
