
import { createIcons, MapPin, Search, Navigation, Menu, Zap, Droplets, Wrench, Hammer, GraduationCap, Scissors, Palette, Smartphone, Sparkles, Leaf, Star, CheckCircle, Briefcase, Phone, MessageCircle, ArrowLeft, LayoutDashboard, User, LogOut, SearchX } from 'lucide';
import { Header, Footer, HomePage, ResultsPage, LoginPage, RegisterPage, DashboardPage } from './pages.js';

// Global State
window.appState = {
  user: null,
  categories: [],
  searchResults: [],
  currentPath: window.location.pathname
};

// Router
window.router = {
  navigate: (path, data = null) => {
    window.history.pushState(data, '', path);
    window.appState.currentPath = path;
    render();
  }
};

// Auth
window.auth = {
  register: async (form) => {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const res = await fetch('/api/provider/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      window.utils.showToast('Registration successful! Please login.');
      window.router.navigate('/login');
    } else {
      const err = await res.json();
      window.utils.showToast(err.error, 'error');
    }
  },
  login: async (form) => {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const res = await fetch('/api/provider/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      const { provider } = await res.json();
      window.appState.user = provider;
      window.utils.showToast('Welcome back, ' + provider.name);
      window.router.navigate('/provider/dashboard');
    } else {
      window.utils.showToast('Invalid credentials', 'error');
    }
  },
  logout: async () => {
    await fetch('/api/logout', { method: 'POST' });
    window.appState.user = null;
    window.router.navigate('/');
  },
  checkSession: async () => {
    const res = await fetch('/api/provider/profile');
    if (res.ok) {
      window.appState.user = await res.json();
      render();
    }
  }
};

// Admin Actions
window.admin = {
  approve: async (id) => {
    await fetch('/api/admin/approve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: 'approved' })
    });
    render();
  },
  reject: async (id) => {
    await fetch('/api/admin/approve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: 'rejected' })
    });
    render();
  }
};

// Utils
window.utils = {
  detectLocation: () => {
    if (navigator.geolocation) {
      window.utils.showToast('Detecting location...');
      navigator.geolocation.getCurrentPosition(async (pos) => {
        document.getElementById('pincode').value = '452001';
        window.utils.showToast('Location detected: Indore, MP');
      }, () => {
        window.utils.showToast('Location access denied', 'error');
      });
    }
  },
  showToast: (msg, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 rounded-2xl shadow-2xl z-50 animate-bounce font-bold text-white ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}`;
    toast.innerText = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }
};

// Services
window.services = {
  fetchCategories: async () => {
    const res = await fetch('/api/categories');
    window.appState.categories = await res.json();
    render();
  },
  search: async () => {
    const query = document.getElementById('search-query')?.value || '';
    const pincode = document.getElementById('pincode')?.value || '';
    const res = await fetch(`/api/services?query=${query}&pincode=${pincode}`);
    window.appState.searchResults = await res.json();
    window.router.navigate('/results');
  },
  filterByCategory: async (id) => {
    const res = await fetch(`/api/services?category=${id}`);
    window.appState.searchResults = await res.json();
    window.router.navigate('/results');
  }
};

// Render function
async function render() {
  const root = document.getElementById('app');
  const path = window.appState.currentPath;

  let content = '';

  if (path === '/') {
    content = HomePage(window.appState.categories);
  } else if (path === '/results') {
    content = ResultsPage(window.appState.searchResults);
  } else if (path === '/login') {
    content = LoginPage();
  } else if (path === '/register') {
    content = RegisterPage(window.appState.categories);
  } else if (path === '/provider/dashboard') {
    if (!window.appState.user) {
      window.router.navigate('/login');
      return;
    }
    content = DashboardPage(window.appState.user);
  } else if (path === '/admin/dashboard') {
    const statsRes = await fetch('/api/stats');
    const stats = await statsRes.json();
    const providersRes = await fetch('/api/admin/providers');
    const providers = await providersRes.json();
    content = AdminDashboardPage(stats, providers);
  } else {
    content = `<div class="py-40 text-center">
      <h2 class="text-3xl font-bold">404</h2>
      <p class="text-gray-500">Page not found: ${path}</p>
      <button onclick="router.navigate('/')" class="mt-4 text-orange-500 font-bold">Return Home</button>
    </div>`;
  }

  root.innerHTML = `
    ${Header(window.appState.user)}
    <div id="main-content" class="animate-in fade-in duration-500">${content}</div>
    ${Footer()}
  `;

  // Update icons
  createIcons({
    icons: { MapPin, Search, Navigation, Menu, Zap, Droplets, Wrench, Hammer, GraduationCap, Scissors, Palette, Smartphone, Sparkles, Leaf, Star, CheckCircle, Briefcase, Phone, MessageCircle, ArrowLeft, LayoutDashboard, User, LogOut, SearchX }
  });
}

// Initial Load
window.addEventListener('popstate', () => {
  window.appState.currentPath = window.location.pathname;
  render();
});

auth.checkSession();
services.fetchCategories();
render();

