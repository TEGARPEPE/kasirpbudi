const state = {
  products: [
    { id: 1, name: 'Kopi Latte', cat: 'Minuman', price: 25000, stock: 20, img: '' },
    { id: 2, name: 'Americano', cat: 'Minuman', price: 20000, stock: 18, img: '' },
    { id: 3, name: 'Roti Cokelat', cat: 'Makanan', price: 15000, stock: 12, img: '' },
    { id: 4, name: 'Muffin Blueberry', cat: 'Makanan', price: 18000, stock: 10, img: '' },
    { id: 5, name: 'Air Mineral', cat: 'Minuman', price: 8000, stock: 50, img: '' },
    { id: 6, name: 'Teh Tarik', cat: 'Minuman', price: 18000, stock: 22, img: '' },
    { id: 7, name: 'Brownies', cat: 'Makanan', price: 22000, stock: 8, img: '' },
    { id: 8, name: 'Croissant', cat: 'Makanan', price: 20000, stock: 14, img: '' }
  ],
  cart: [],
  salesFeed: [],
  orders: [],
  editingId: null,
};

const rupiah = n => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0);
const qs = s => document.querySelector(s);
const qsa = s => [...document.querySelectorAll(s)];

function initSidebar() {
  qs('#toggleSidebar').onclick = () => qs('#sidebar').classList.toggle('open');
  const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
  qsa('.menu a').forEach(a => {
    if (a.dataset.page === currentPage) a.classList.add('active');
  });
}

function renderUser() {
  const name = localStorage.getItem('userName') || 'Guest';
  qs('#userName').textContent = name;
}