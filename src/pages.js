
/**
 * LocalConnect - UI Components and Pages
 */

export const Header = (user = null) => `
  <nav class="bg-white border-b border-gray-100 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16 items-center">
        <div class="flex items-center gap-2 cursor-pointer" onclick="router.navigate('/')">
          <div class="bg-orange-500 p-1.5 rounded-lg">
            <i data-lucide="map-pin" class="text-white w-6 h-6"></i>
          </div>
          <span class="text-2xl font-bold font-display tracking-tight">LocalConnect</span>
        </div>
        
        <div class="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#" onclick="router.navigate('/')" class="text-gray-600 hover:text-orange-500 transition-colors">Home</a>
          <a href="#" onclick="router.navigate('/about')" class="text-gray-600 hover:text-orange-500 transition-colors">About</a>
          <a href="#" onclick="router.navigate('/contact')" class="text-gray-600 hover:text-orange-500 transition-colors">Contact</a>
          ${user ? `
            <div class="h-8 w-px bg-gray-200"></div>
            <a href="#" onclick="router.navigate('/provider/dashboard')" class="text-gray-600 hover:text-orange-500 transition-colors">Dashboard</a>
            <button onclick="auth.logout()" class="bg-gray-100 text-gray-700 px-4 py-2 rounded-full hover:bg-gray-200 transition-all">Logout</button>
          ` : `
            <a href="#" onclick="router.navigate('/login')" class="text-gray-600 hover:text-orange-500 transition-colors">Provider Login</a>
            <button onclick="router.navigate('/register')" class="bg-orange-500 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-200 transition-all">Register as Provider</button>
          `}
        </div>

        <div class="md:hidden">
          <button id="mobile-menu-btn" class="p-2 text-gray-600">
            <i data-lucide="menu" class="w-6 h-6"></i>
          </button>
        </div>
      </div>
    </div>
  </nav>
`;

export const Footer = () => `
  <footer class="bg-white border-t border-gray-100 py-12 mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div class="col-span-1 md:col-span-2">
          <div class="flex items-center gap-2 mb-4">
            <div class="bg-orange-500 p-1 rounded">
              <i data-lucide="map-pin" class="text-white w-5 h-5"></i>
            </div>
            <span class="text-xl font-bold tracking-tight">LocalConnect</span>
          </div>
          <p class="text-gray-500 max-w-sm leading-relaxed">Connecting you with the most trusted local experts in your neighborhood. Simple, reliable, and hyper-local.</p>
        </div>
        <div>
          <h4 class="font-bold mb-4">Search Services</h4>
          <ul class="space-y-2 text-sm text-gray-600">
            <li><a href="#" class="hover:text-orange-500">Electricians</a></li>
            <li><a href="#" class="hover:text-orange-500">Plumbers</a></li>
            <li><a href="#" class="hover:text-orange-500">Tutors</a></li>
            <li><a href="#" class="hover:text-orange-500">All Categories</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold mb-4">For Providers</h4>
          <ul class="space-y-2 text-sm text-gray-600">
            <li><a href="#" onclick="router.navigate('/register')" class="hover:text-orange-500">Register Business</a></li>
            <li><a href="#" onclick="router.navigate('/login')" class="hover:text-orange-500">Provider Login</a></li>
            <li><a href="#" class="hover:text-orange-500">Community Support</a></li>
          </ul>
        </div>
      </div>
      <div class="border-t border-gray-50 mt-12 pt-8 text-center text-sm text-gray-400">
        &copy; 2026 LocalConnect. All rights reserved.
      </div>
    </div>
  </footer>
`;

export const HomePage = (categories) => `
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
    <div class="text-center mb-16">
      <h1 class="text-5xl md:text-7xl font-bold font-display tracking-tight text-gray-900 mb-6">
        Find Trusted Local <br/>
        <span class="text-orange-500 underline decoration-4 underline-offset-8">Service Experts</span>
      </h1>
      <p class="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
        Connecting small town communities with reliable professionals nearby. No account needed to book.
      </p>
    </div>

    <!-- Search Bar -->
    <div class="max-w-4xl mx-auto bg-white p-2 rounded-3xl shadow-xl shadow-gray-200/50 flex flex-col md:flex-row gap-2 border border-gray-100">
      <div class="flex-1 flex items-center px-4 py-3 gap-3 border-r border-gray-100">
        <i data-lucide="search" class="text-gray-400 w-5 h-5"></i>
        <input type="text" id="search-query" placeholder="What service do you need?" class="w-full focus:outline-none text-gray-700">
      </div>
      <div class="w-full md:w-48 flex items-center px-4 py-3 gap-3 border-r border-gray-100">
        <i data-lucide="map-pin" class="text-gray-400 w-5 h-5"></i>
        <input type="text" id="pincode" placeholder="Pincode" class="w-full focus:outline-none text-gray-700">
        <button onclick="utils.detectLocation()" class="text-orange-500 hover:text-orange-600">
          <i data-lucide="navigation" class="w-4 h-4"></i>
        </button>
      </div>
      <button onclick="services.search()" class="bg-orange-500 text-white px-10 py-4 rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-200">
        Find Now
      </button>
    </div>

    <!-- Categories -->
    <div class="mt-24">
      <div class="flex justify-between items-end mb-8">
        <div>
          <h2 class="text-3xl font-bold text-gray-900">Popular Categories</h2>
          <p class="text-gray-500 mt-2">Browse the most requested services in your area</p>
        </div>
        <a href="#" class="text-orange-500 font-semibold hover:underline">View All</a>
      </div>
      
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
        ${categories.map(cat => `
          <div onclick="services.filterByCategory('${cat.id}')" class="bg-white p-8 rounded-3xl border border-gray-100 text-center hover:border-orange-200 hover:shadow-xl hover:shadow-orange-50/50 transition-all cursor-pointer group">
            <div class="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-500 transition-colors">
              <i data-lucide="${getIconForCategory(cat.name)}" class="text-orange-500 w-8 h-8 group-hover:text-white transition-colors"></i>
            </div>
            <h3 class="font-bold text-gray-900">${cat.name}</h3>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
`;

export const ResultsPage = (results) => `
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
      <div>
        <h2 class="text-3xl font-bold text-gray-900">${results.length} Experts Found</h2>
        <p class="text-gray-500">Showing top rated professionals near you</p>
      </div>
      <div class="flex items-center gap-2">
        <span class="text-sm text-gray-400">Sort by:</span>
        <select class="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
          <option>Top Rated</option>
          <option>Nearest</option>
          <option>Experience</option>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      ${results.length ? results.map(provider => `
        <div class="bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-gray-200/50 transition-all group">
          <div class="relative h-48 bg-gray-100">
            <img src="${provider.profile_image || 'https://images.unsplash.com/photo-1560066914-1f29c2cc1918?q=80&w=400'}" class="w-full h-full object-cover">
            ${provider.is_verified ? `
              <div class="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                <i data-lucide="check-circle" class="w-3 h-3"></i> Verified
              </div>
            ` : ''}
          </div>
          <div class="p-6">
            <div class="flex justify-between items-start mb-2">
              <div>
                <span class="text-xs font-bold text-orange-500 uppercase tracking-wider">${provider.category}</span>
                <h3 class="text-xl font-bold text-gray-900 mt-1">${provider.name}</h3>
              </div>
              <div class="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-2 py-1 rounded-lg text-sm font-bold">
                <i data-lucide="star" class="w-4 h-4 fill-current"></i> ${Number(provider.rating).toFixed(1)}
              </div>
            </div>
            <p class="text-gray-500 text-sm line-clamp-2 mb-4 leading-relaxed">${provider.description}</p>
            <div class="flex items-center gap-3 text-sm text-gray-500 mb-6">
              <span class="flex items-center gap-1"><i data-lucide="map-pin" class="w-4 h-4"></i> ${provider.city}</span>
              <span class="h-1 w-1 bg-gray-300 rounded-full"></span>
              <span class="flex items-center gap-1"><i data-lucide="briefcase" class="w-4 h-4"></i> ${provider.experience} Exp</span>
            </div>
            <div class="flex gap-2">
              <a href="tel:${provider.phone}" class="flex-1 bg-gray-900 text-white text-center py-3 rounded-xl font-bold hover:bg-black transition-colors flex items-center justify-center gap-2">
                <i data-lucide="phone" class="w-4 h-4"></i> Call
              </a>
              <a href="https://wa.me/${provider.phone}" target="_blank" class="flex-1 bg-green-500 text-white text-center py-3 rounded-xl font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
                <i data-lucide="message-circle" class="w-4 h-4"></i> WhatsApp
              </a>
            </div>
          </div>
        </div>
      `).join('') : `
        <div class="col-span-full py-20 text-center">
          <div class="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <i data-lucide="search-x" class="text-gray-400 w-10 h-10"></i>
          </div>
          <h3 class="text-2xl font-bold text-gray-900">No experts found</h3>
          <p class="text-gray-500 mt-2">Try searching with a different pincode or category</p>
          <button onclick="router.navigate('/')" class="mt-6 text-orange-500 font-bold">Clear All Filters</button>
        </div>
      `}
    </div>
  </section>
`;

export const LoginPage = () => `
  <section class="max-w-md mx-auto px-4 py-20">
    <div class="bg-white p-10 rounded-3xl border border-gray-100 shadow-2xl shadow-gray-200/50">
      <h2 class="text-3xl font-bold mb-2">Welcome Back</h2>
      <p class="text-gray-500 mb-8 text-sm">Access your provider dashboard to manage leads</p>
      
      <form onsubmit="event.preventDefault(); auth.login(this)" class="space-y-6">
        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
          <input type="email" name="email" required class="w-full bg-gray-50 border-none px-4 py-3.5 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all">
        </div>
        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2">Password</label>
          <input type="password" name="password" required class="w-full bg-gray-50 border-none px-4 py-3.5 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all">
        </div>
        <button type="submit" class="w-full bg-orange-500 text-white py-4 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-100">
          Login Account
        </button>
      </form>
      
      <p class="mt-8 text-center text-sm text-gray-500">
        Don't have an account? <a href="#" onclick="router.navigate('/register')" class="text-orange-500 font-bold hover:underline">Sign up as provider</a>
      </p>
    </div>
  </section>
`;

export const RegisterPage = (categories) => `
  <section class="max-w-2xl mx-auto px-4 py-16">
    <div class="bg-white p-10 rounded-3xl border border-gray-100 shadow-2xl shadow-gray-200/50">
      <div class="flex items-center gap-4 mb-8">
        <button onclick="router.navigate('/login')" class="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <i data-lucide="arrow-left" class="w-6 h-6"></i>
        </button>
        <div>
          <h2 class="text-3xl font-bold">Start Your Business</h2>
          <p class="text-gray-500 text-sm">Join the community of trusted local experts</p>
        </div>
      </div>
      
      <form onsubmit="event.preventDefault(); auth.register(this)" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="md:col-span-2">
          <label class="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
          <input type="text" name="name" required class="w-full bg-gray-50 border-none px-4 py-3.5 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all">
        </div>
        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2">Email</label>
          <input type="email" name="email" required class="w-full bg-gray-50 border-none px-4 py-3.5 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all">
        </div>
        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2">Phone</label>
          <input type="tel" name="phone" required class="w-full bg-gray-50 border-none px-4 py-3.5 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all">
        </div>
        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2">Password</label>
          <input type="password" name="password" required class="w-full bg-gray-50 border-none px-4 py-3.5 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all">
        </div>
        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2">Category</label>
          <select name="category_id" required class="w-full bg-gray-50 border-none px-4 py-3.5 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all">
            ${categories.map(cat => `<option value="${cat.id}">${cat.name}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2">Experience (Years)</label>
          <input type="number" name="experience" required class="w-full bg-gray-50 border-none px-4 py-3.5 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all">
        </div>
        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2">City</label>
          <input type="text" name="city" required class="w-full bg-gray-50 border-none px-4 py-3.5 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all">
        </div>
        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2">Pincode</label>
          <input type="text" name="pincode" required class="w-full bg-gray-50 border-none px-4 py-3.5 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all">
        </div>
        <div class="md:col-span-2">
          <label class="block text-sm font-bold text-gray-700 mb-2">Bio / Description</label>
          <textarea name="description" rows="3" class="w-full bg-gray-50 border-none px-4 py-3.5 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all"></textarea>
        </div>
        <div class="md:col-span-2">
          <button type="submit" class="w-full bg-orange-500 text-white py-4 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-100">
            Create Profile
          </button>
        </div>
      </form>
    </div>
  </section>
`;

export const DashboardPage = (provider) => `
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
      <div>
        <h1 class="text-4xl font-bold text-gray-900">Expert Dashboard</h1>
        <p class="text-gray-500 mt-1">Welcome, ${provider.name}. Here's your business performance.</p>
      </div>
      <div class="flex gap-3">
        <button class="bg-white border border-gray-200 px-6 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition-all flex items-center gap-2">
          <i data-lucide="user" class="w-4 h-4"></i> Edit Profile
        </button>
        <button class="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-black transition-all">
          Manage Leads
        </button>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      <div class="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div class="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-4">
          <i data-lucide="layout-dashboard" class="w-6 h-6"></i>
        </div>
        <div class="text-3xl font-bold text-gray-900">42</div>
        <div class="text-gray-500 text-sm mt-1 uppercase font-bold tracking-wider">Profile Views</div>
      </div>
      <div class="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div class="w-12 h-12 bg-yellow-50 text-yellow-500 rounded-2xl flex items-center justify-center mb-4">
          <i data-lucide="star" class="w-6 h-6"></i>
        </div>
        <div class="text-3xl font-bold text-gray-900">${provider.rating || 4.8}</div>
        <div class="text-gray-500 text-sm mt-1 uppercase font-bold tracking-wider">Avg Rating</div>
      </div>
      <div class="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div class="w-12 h-12 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center mb-4">
          <i data-lucide="message-circle" class="w-6 h-6"></i>
        </div>
        <div class="text-3xl font-bold text-gray-900">12</div>
        <div class="text-gray-500 text-sm mt-1 uppercase font-bold tracking-wider">Leads Today</div>
      </div>
      <div class="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div class="w-12 h-12 bg-purple-50 text-purple-500 rounded-2xl flex items-center justify-center mb-4">
          <i data-lucide="check-circle" class="w-6 h-6"></i>
        </div>
        <div class="text-3xl font-bold text-gray-900">${provider.status === 'approved' ? 'Active' : 'Pending'}</div>
        <div class="text-gray-500 text-sm mt-1 uppercase font-bold tracking-wider">Status</div>
      </div>
    </div>

    <!-- Recent Activity -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 bg-white rounded-3xl border border-gray-100 p-8">
        <h3 class="text-xl font-bold mb-6">Recent Customer Reviews</h3>
        <div class="space-y-6">
          <div class="border-b border-gray-50 pb-6">
            <div class="flex justify-between items-center mb-2">
              <span class="font-bold">+91 98765 43210</span>
              <span class="text-xs text-gray-400">2 days ago</span>
            </div>
            <div class="flex text-yellow-400 mb-2">
              <i data-lucide="star" class="w-4 h-4 fill-current"></i>
              <i data-lucide="star" class="w-4 h-4 fill-current"></i>
              <i data-lucide="star" class="w-4 h-4 fill-current"></i>
              <i data-lucide="star" class="w-4 h-4 fill-current"></i>
              <i data-lucide="star" class="w-4 h-4 fill-current"></i>
            </div>
            <p class="text-gray-600 italic">"Excellent work. Professional and arrived exactly on time. Highly recommended for any electrical issues."</p>
          </div>
        </div>
      </div>
      <div class="bg-white rounded-3xl border border-gray-100 p-8">
        <h3 class="text-xl font-bold mb-6">Quick Links</h3>
        <div class="space-y-4">
          <button class="w-full text-left p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors flex items-center gap-4">
            <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <i data-lucide="palette" class="w-5 h-5 text-gray-400"></i>
            </div>
            <span>Change Profile Image</span>
          </button>
          <button class="w-full text-left p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors flex items-center gap-4">
            <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <i data-lucide="smartphone" class="w-5 h-5 text-gray-400"></i>
            </div>
            <span>Update Phone Number</span>
          </button>
        </div>
      </div>
    </div>
  </section>
`;

export const AdminDashboardPage = (stats, providers) => `
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <h1 class="text-4xl font-bold text-gray-900 mb-8">Admin Central</h1>
    
    <!-- Stats -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      <div class="bg-gray-900 text-white p-8 rounded-3xl">
        <div class="text-3xl font-bold">${stats.providers}</div>
        <div class="text-gray-400 text-sm mt-1 uppercase font-bold tracking-wider">Total Providers</div>
      </div>
      <div class="bg-white border border-gray-100 p-8 rounded-3xl">
        <div class="text-3xl font-bold text-gray-900">${stats.users}</div>
        <div class="text-gray-500 text-sm mt-1 uppercase font-bold tracking-wider">Total Users</div>
      </div>
      <div class="bg-white border border-gray-100 p-8 rounded-3xl">
        <div class="text-3xl font-bold text-gray-900">${stats.reviews}</div>
        <div class="text-gray-500 text-sm mt-1 uppercase font-bold tracking-wider">Total Reviews</div>
      </div>
      <div class="bg-orange-500 text-white p-8 rounded-3xl">
        <div class="text-3xl font-bold">${stats.categories}</div>
        <div class="text-orange-100 text-sm mt-1 uppercase font-bold tracking-wider">Categories</div>
      </div>
    </div>

    <!-- Provider Management -->
    <div class="bg-white rounded-3xl border border-gray-100 overflow-hidden">
      <div class="p-8 border-b border-gray-50">
        <h3 class="text-xl font-bold">Manage Providers</h3>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead class="bg-gray-50 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <tr>
              <th class="px-8 py-4">Name</th>
              <th class="px-8 py-4">Category</th>
              <th class="px-8 py-4">Status</th>
              <th class="px-8 py-4">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            ${providers.map(p => `
              <tr>
                <td class="px-8 py-6 font-bold">${p.name}</td>
                <td class="px-8 py-6 text-gray-500">${p.category}</td>
                <td class="px-8 py-6">
                  <span class="px-3 py-1 rounded-full text-xs font-bold ${p.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}">
                    ${p.status.toUpperCase()}
                  </span>
                </td>
                <td class="px-8 py-6">
                  ${p.status === 'pending' ? `
                    <button onclick="admin.approve('${p.id}')" class="text-orange-500 font-bold hover:underline">Approve</button>
                  ` : `
                    <button onclick="admin.reject('${p.id}')" class="text-red-500 font-bold hover:underline">Reject</button>
                  `}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </section>
`;
