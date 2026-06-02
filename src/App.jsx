import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  BarChart2, 
  ShoppingCart, 
  ShoppingBag, 
  FileText, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  ChevronDown,
  TrendingUp,
  Box,
  UserPlus,
  Users,
  Download,
  Filter,
  ArrowUpDown
} from 'lucide-react';

const App = () => { 
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('asc'); 
  const [cityFilter, setCityFilter] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Failed to fetch data');
        const data = await response.json();
        setUsers(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const uniqueCities = useMemo(() => {
    const cities = users.map(user => user.address.city);
    return [...new Set(cities)].sort();
  }, [users]);

  const filteredAndSortedUsers = useMemo(() => {
    let result = [...users];
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(
        user => 
          user.name.toLowerCase().includes(lowerSearch) || 
          user.email.toLowerCase().includes(lowerSearch)
      );
    }
    if (cityFilter) {
      result = result.filter(user => user.address.city === cityFilter);
    }
    result.sort((a, b) => {
      const compare = a.name.localeCompare(b.name);
      return sortOrder === 'asc' ? compare : -compare;
    });

    return result;
  }, [users, searchTerm, cityFilter, sortOrder]);
  const revenueData = [
    { day: 'Monday', online: 60, offline: 40 },
    { day: 'Tuesday', online: 70, offline: 50 },
    { day: 'Wednesday', online: 40, offline: 90 },
    { day: 'Thursday', online: 65, offline: 45 },
    { day: 'Friday', online: 55, offline: 50 },
    { day: 'Saturday', online: 75, offline: 60 },
    { day: 'Sunday', online: 85, offline: 45 },
  ];

  const targetRealityData = [
    { month: 'Jan', reality: 60, target: 40 },
    { month: 'Feb', reality: 50, target: 70 },
    { month: 'Mar', reality: 45, target: 55 },
    { month: 'Apr', reality: 70, target: 60 },
    { month: 'May', reality: 85, target: 95 },
    { month: 'June', reality: 50, target: 75 },
    { month: 'July', reality: 80, target: 90 },
  ];

  const volumeServiceData = [
    { label: '', vol: 35, srv: 45 },
    { label: '', vol: 50, srv: 50 },
    { label: '', vol: 55, srv: 25 },
    { label: '', vol: 45, srv: 30 },
    { label: '', vol: 30, srv: 30 },
    { label: '', vol: 25, srv: 45 },
  ];

  const topProducts = [
    { id: '01', name: 'Home Decor Range', pop: 85, sales: '45%', color: 'bg-blue-500', text: 'text-blue-500', border: 'border-blue-200' },
    { id: '02', name: 'Disney Princess Pink Bag 18"', pop: 45, sales: '29%', color: 'bg-green-500', text: 'text-green-500', border: 'border-green-200' },
    { id: '03', name: 'Bathroom Essentials', pop: 35, sales: '18%', color: 'bg-purple-500', text: 'text-purple-500', border: 'border-purple-200' },
    { id: '04', name: 'Apple Smartwatches', pop: 55, sales: '25%', color: 'bg-orange-500', text: 'text-orange-500', border: 'border-orange-200' },
  ];

  return (
    <div className="flex h-screen bg-[#f3f9f6] text-slate-800 font-sans overflow-hidden">
      <aside className="w-64 bg-white flex flex-col h-full shadow-sm flex-shrink-0">
        <div className="p-6 flex items-center space-x-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
             <span className="text-white font-bold text-xl">D</span>
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">Dabang</span>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
          <NavItem icon={<BarChart2 size={20} />} label="Leaderboard" />
          <NavItem icon={<ShoppingCart size={20} />} label="Order" />
          <NavItem icon={<ShoppingBag size={20} />} label="Products" />
          <NavItem icon={<TrendingUp size={20} />} label="Sales Report" />
          <NavItem icon={<MessageSquare size={20} />} label="Messages" />
          <NavItem icon={<Settings size={20} />} label="Settings" />
          <NavItem icon={<LogOut size={20} />} label="Sign Out" />
        </nav>
        <div className="p-4 mt-auto">
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-5 text-center text-white shadow-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-10 rounded-full -mr-12 -mt-12"></div>
             <div className="absolute bottom-0 left-0 w-16 h-16 bg-white opacity-10 rounded-full -ml-8 -mb-8"></div>
             <div className="w-10 h-10 bg-white/20 rounded-xl mx-auto flex items-center justify-center mb-3">
               <span className="font-bold text-lg text-white">D</span>
             </div>
             <h4 className="font-semibold mb-1">Dabang Pro</h4>
             <p className="text-xs text-indigo-100 mb-4 opacity-90">Get access to all features on tetumbas</p>
             <button className="w-full bg-white text-indigo-600 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-50 transition-colors">
               Get Pro
             </button>
          </div>
        </div>
      </aside>
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-20 flex items-center justify-between px-8 flex-shrink-0">
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <div className="flex items-center space-x-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search here..." 
                className="pl-10 pr-4 py-2.5 bg-white rounded-xl text-sm focus:outline-none w-64 shadow-sm"
              />
            </div>
            <div className="flex items-center space-x-2 text-sm font-medium cursor-pointer">
              <img src="https://flagcdn.com/w20/us.png" alt="US" className="w-5 h-auto rounded-sm" />
              <span>Eng (US)</span>
              <ChevronDown size={14} className="text-slate-400" />
            </div>
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center relative cursor-pointer text-orange-500">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
            <div className="flex items-center space-x-3 cursor-pointer">
              <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
              <div className="text-sm">
                <p className="font-semibold text-slate-800">Musfiq</p>
                <p className="text-xs text-slate-500">Admin</p>
              </div>
              <ChevronDown size={14} className="text-slate-400" />
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8 pt-2 space-y-6">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-7 bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Today's Sales</h3>
                  <p className="text-sm text-slate-500">Sales Summary</p>
                </div>
                <button className="flex items-center space-x-2 text-sm border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors">
                  <Download size={16} />
                  <span>Export</span>
                </button>
              </div>
              <div className="grid grid-cols-4 gap-4">
                <SummaryCard 
                  color="bg-red-50" iconColor="text-red-500" iconBg="bg-red-100" 
                  value="$1k" title="Total Sales" subtitle="+8% from yesterday" 
                  icon={<BarChart2 size={18} />} 
                />
                <SummaryCard 
                  color="bg-orange-50" iconColor="text-orange-500" iconBg="bg-orange-100" 
                  value="300" title="Total Order" subtitle="+5% from yesterday" 
                  icon={<FileText size={18} />} 
                />
                <SummaryCard 
                  color="bg-green-50" iconColor="text-green-500" iconBg="bg-green-100" 
                  value="5" title="Product Sold" subtitle="+1.2% from yesterday" 
                  icon={<Box size={18} />} 
                />
                <SummaryCard 
                  color="bg-purple-50" iconColor="text-purple-500" iconBg="bg-purple-100" 
                  value="8" title="New Customers" subtitle="0.5% from yesterday" 
                  icon={<UserPlus size={18} />} 
                />
              </div>
            </div>
            <div className="col-span-12 lg:col-span-5 bg-white rounded-2xl p-6 shadow-sm flex flex-col">
               <h3 className="text-lg font-bold text-slate-800 mb-6">Visitor Insights</h3>
               <div className="flex-1 relative w-full h-40">
                  <svg viewBox="0 0 400 150" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                    <line x1="0" y1="0" x2="400" y2="0" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="0" y1="37.5" x2="400" y2="37.5" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="0" y1="75" x2="400" y2="75" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="0" y1="112.5" x2="400" y2="112.5" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="0" y1="150" x2="400" y2="150" stroke="#f1f5f9" strokeWidth="1" />
                    
                    
                    <path d="M0,80 Q50,40 100,60 T200,90 T300,30 T400,80" fill="none" stroke="#a855f7" strokeWidth="3" />
                    <path d="M0,100 Q60,130 120,90 T240,40 T320,50 T400,120" fill="none" stroke="#ef4444" strokeWidth="3" />
                    <path d="M0,50 Q80,20 160,80 T260,30 T340,60 T400,90" fill="none" stroke="#22c55e" strokeWidth="3" />
                  </svg>
                  
                  <div className="flex justify-between text-[10px] text-slate-400 mt-2">
                    <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                  </div>
               </div>
               <div className="flex justify-center items-center space-x-4 mt-8 text-xs font-medium text-slate-600">
                  <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-purple-500 mr-2"></span>Loyal Customers</span>
                  <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>New Customers</span>
                  <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>Unique Customers</span>
               </div>
            </div>
          </div>

    
          <div className="grid grid-cols-12 gap-6">
            
            
            <div className="col-span-12 lg:col-span-6 bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-6">Total Revenue</h3>
              <div className="h-48 flex items-end justify-between px-2">
                {revenueData.map((d, i) => (
                  <div key={i} className="flex flex-col items-center space-y-2">
                    <div className="flex space-x-1 items-end h-36">
                      <div className="w-3 bg-blue-500 rounded-t-sm" style={{ height: `${d.online}%` }}></div>
                      <div className="w-3 bg-teal-400 rounded-t-sm" style={{ height: `${d.offline}%` }}></div>
                    </div>
                    <span className="text-[11px] text-slate-400">{d.day}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-center space-x-6 mt-4">
                <span className="text-xs flex items-center text-slate-600"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>Online Sales</span>
                <span className="text-xs flex items-center text-slate-600"><span className="w-2 h-2 bg-teal-400 rounded-full mr-2"></span>Offline Sales</span>
              </div>
            </div>

            
            <div className="col-span-12 lg:col-span-3 bg-white rounded-2xl p-6 shadow-sm flex flex-col">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Customer Satisfaction</h3>
              <div className="flex-1 relative">
                <svg viewBox="0 0 200 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                 
                  <path d="M0,80 Q30,90 60,70 T120,80 T170,60 L200,40 L200,100 L0,100 Z" fill="#e0f2fe" opacity="0.5" />
                  <path d="M0,40 Q40,60 80,30 T160,50 L200,20 L200,100 L0,100 Z" fill="#dcfce7" opacity="0.5" />
                  
                  
                  <path d="M0,80 Q30,90 60,70 T120,80 T170,60 L200,40" fill="none" stroke="#3b82f6" strokeWidth="2" />
                  <path d="M0,40 Q40,60 80,30 T160,50 L200,20" fill="none" stroke="#22c55e" strokeWidth="2" />
                  
                  
                  <circle cx="60" cy="70" r="3" fill="#3b82f6" />
                  <circle cx="120" cy="80" r="3" fill="#3b82f6" />
                  <circle cx="80" cy="30" r="3" fill="#22c55e" />
                  <circle cx="160" cy="50" r="3" fill="#22c55e" />
                </svg>
              </div>
              <div className="flex justify-between mt-4 border-t pt-4">
                <div className="text-center">
                  <span className="text-[10px] text-slate-400 flex items-center justify-center"><span className="w-2 h-1 bg-blue-500 mr-1 rounded-full"></span> Last Month</span>
                  <p className="font-bold text-sm">$3,004</p>
                </div>
                <div className="text-center border-l pl-4">
                  <span className="text-[10px] text-slate-400 flex items-center justify-center"><span className="w-2 h-1 bg-green-500 mr-1 rounded-full"></span> This Month</span>
                  <p className="font-bold text-sm">$4,504</p>
                </div>
              </div>
            </div>

            
            <div className="col-span-12 lg:col-span-3 bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Target vs Reality</h3>
              <div className="h-32 flex items-end justify-between px-1 mb-4">
                {targetRealityData.map((d, i) => (
                  <div key={i} className="flex space-x-1 items-end h-full">
                    <div className="w-2.5 bg-green-400 rounded-sm" style={{ height: `${d.reality}%` }}></div>
                    <div className="w-2.5 bg-yellow-400 rounded-sm" style={{ height: `${d.target}%` }}></div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 mb-4 px-1">
                {targetRealityData.map((d, i) => <span key={i}>{d.month}</span>)}
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded bg-green-50 flex items-center justify-center"><ShoppingBag size={14} className="text-green-500"/></div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Reality Sales</p>
                      <p className="text-[10px] text-slate-400">Global</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-green-500">8.823</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded bg-yellow-50 flex items-center justify-center"><Box size={14} className="text-yellow-500"/></div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Target Sales</p>
                      <p className="text-[10px] text-slate-400">Commercial</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-yellow-500">12.122</span>
                </div>
              </div>
            </div>
          </div>

          
          <div className="grid grid-cols-12 gap-6">
            
            
            <div className="col-span-12 lg:col-span-6 bg-white rounded-2xl p-6 shadow-sm overflow-x-auto">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Top Products</h3>
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-400 border-b">
                  <tr>
                    <th className="font-medium pb-3 w-8">#</th>
                    <th className="font-medium pb-3">Name</th>
                    <th className="font-medium pb-3">Popularity</th>
                    <th className="font-medium pb-3 text-right">Sales</th>
                  </tr>
                </thead>
                <tbody>
                  {topProducts.map((prod) => (
                    <tr key={prod.id} className="border-b border-slate-50 last:border-0">
                      <td className="py-4 text-slate-500">{prod.id}</td>
                      <td className="py-4 font-medium text-slate-800">{prod.name}</td>
                      <td className="py-4 w-1/3">
                        <div className="w-full bg-slate-100 rounded-full h-1.5">
                          <div className={`h-1.5 rounded-full ${prod.color}`} style={{ width: `${prod.pop}%` }}></div>
                        </div>
                      </td>
                      <td className="py-4 text-right">
                        <span className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${prod.text} ${prod.border} ${prod.color.replace('500', '50')}`}>
                          {prod.sales}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

           
            <div className="col-span-12 lg:col-span-3 bg-white rounded-2xl p-6 shadow-sm flex flex-col min-h-[260px]">
              <h3 className="text-lg font-bold text-slate-800 mb-2">Sales Mapping by Country</h3>
              <div className="flex-1 flex items-center justify-center relative w-full pt-4">
             
                <svg viewBox="0 0 500 250" className="w-full h-auto drop-shadow-sm transition-transform hover:scale-105 duration-500">
                  
                  <g fill="#EAEAEA">
                    
                    <path d="M 40,30 Q 80,10 130,20 Q 150,50 110,60 Q 80,60 40,30 Z" />
                    <path d="M 80,90 Q 110,80 130,120 Q 110,130 90,110 Z" />
                    
                    <path d="M 120,130 Q 160,120 180,160 Q 170,220 140,240 Q 130,190 120,130 Z" />
                    
                    <path d="M 230,30 Q 280,10 300,50 Q 260,70 230,30 Z" />
                    
                    <path d="M 220,80 Q 280,70 300,120 Q 290,180 260,220 Q 230,160 220,80 Z" />
                    
                    <path d="M 300,30 Q 400,10 450,50 Q 420,100 350,90 Q 300,80 300,30 Z" />
                    <path d="M 320,100 Q 360,90 380,130 Q 350,150 320,100 Z" />
                    
                    <path d="M 390,180 Q 450,160 480,200 Q 450,240 390,220 Z" />
                  </g>

                  
                 
                  <path d="M 50,50 Q 90,40 130,50 Q 120,90 80,80 Q 50,70 50,50 Z" fill="#FFA600" />
                  
                  <path d="M 140,140 Q 180,130 190,170 Q 180,210 150,190 Q 130,170 140,140 Z" fill="#FF4B72" />
                 
                  <path d="M 250,130 Q 280,130 280,160 Q 270,180 250,170 Q 240,150 250,130 Z" fill="#4285F4" />
                  
                  <path d="M 290,90 Q 320,90 320,110 Q 310,130 290,120 Q 280,100 290,90 Z" fill="#00C48C" />
                 
                  <path d="M 350,60 Q 420,50 430,90 Q 400,120 350,100 Q 330,80 350,60 Z" fill="#894BFF" />
                  
                  <path d="M 370,140 Q 430,130 440,150 Q 410,170 370,150 Q 360,145 370,140 Z" fill="#00E272" />
                </svg>
              </div>
            </div>

            
            <div className="col-span-12 lg:col-span-3 bg-white rounded-2xl p-6 shadow-sm flex flex-col">
               <h3 className="text-lg font-bold text-slate-800 mb-6">Volume vs Service Level</h3>
               <div className="flex-1 flex items-end justify-between px-2 mb-6 min-h-[120px]">
                 {volumeServiceData.map((d, i) => (
                   <div key={i} className="flex flex-col w-3.5 items-center justify-end h-full">
                     <div className="w-full bg-blue-500 rounded-t-sm" style={{ height: `${d.vol}%` }}></div>
                     <div className="w-full bg-emerald-400 rounded-b-sm" style={{ height: `${d.srv}%` }}></div>
                   </div>
                 ))}
               </div>
               <div className="flex justify-center items-center pt-4 border-t border-slate-50">
                 <div className="text-center px-5">
                    <span className="text-xs text-slate-400 flex items-center justify-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span> Volume</span>
                    <p className="text-sm font-bold mt-1.5 text-slate-700">1,135</p>
                 </div>
                 <div className="h-8 w-px bg-slate-200"></div>
                 <div className="text-center px-5">
                    <span className="text-xs text-slate-400 flex items-center justify-center"><span className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></span> Services</span>
                    <p className="text-sm font-bold mt-1.5 text-slate-700">635</p>
                 </div>
               </div>
            </div>

          </div>

          
          <div className="bg-white rounded-2xl p-6 shadow-sm mt-8 border border-indigo-50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Users Directory</h3>
                
              </div>
              
              <div className="flex flex-wrap items-center gap-3">
               
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search name or email..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-full md:w-64 transition-shadow"
                  />
                </div>
                
               
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <select 
                    value={cityFilter}
                    onChange={(e) => setCityFilter(e.target.value)}
                    className="pl-9 pr-8 py-2 border border-slate-200 rounded-lg text-sm appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                  >
                    <option value="">All Cities</option>
                    {uniqueCities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                </div>
                
                
                <button 
                  onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
                  className="flex items-center space-x-2 border border-slate-200 px-4 py-2 rounded-lg text-sm hover:bg-slate-50 transition-colors"
                >
                  <ArrowUpDown size={16} className="text-slate-500" />
                  <span>Sort {sortOrder === 'asc' ? '(A-Z)' : '(Z-A)'}</span>
                </button>
              </div>
            </div>

            
            <div className="overflow-x-auto rounded-xl border border-slate-100">
              {loading ? (
                <div className="flex flex-col items-center justify-center p-12 text-slate-400">
                  <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                  <p>Fetching users...</p>
                </div>
              ) : error ? (
                <div className="p-8 text-center text-red-500 bg-red-50 rounded-lg m-4">
                  <p className="font-semibold">Failed to load data</p>
                  <p className="text-sm mt-1">{error}</p>
                </div>
              ) : filteredAndSortedUsers.length === 0 ? (
                <div className="p-12 text-center text-slate-500">
                  <Users size={48} className="mx-auto mb-4 opacity-20" />
                  <p>No users found matching your criteria.</p>
                </div>
              ) : (
                <table className="w-full text-sm text-left whitespace-nowrap">
                  <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Name</th>
                      <th className="px-6 py-4 font-semibold">Email</th>
                      <th className="px-6 py-4 font-semibold">Company Name</th>
                      <th className="px-6 py-4 font-semibold">City</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAndSortedUsers.map((user) => (
                      <tr key={user.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                              {user.name.charAt(0)}
                            </div>
                            <span className="font-medium text-slate-800">{user.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-500">{user.email}</td>
                        <td className="px-6 py-4 text-slate-600">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                            {user.company.name}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-slate-500">{user.address.city}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
          
          <div className="h-8"></div> {/* Bottom padding */}
        </div>
      </main>
    </div>
  );
};
const NavItem = ({ icon, label, active = false }) => {
  return (
    <div className={`flex items-center space-x-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
      active 
        ? 'bg-indigo-500 text-white shadow-md shadow-indigo-200' 
        : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'
    }`}>
      <div className={active ? 'text-white' : 'text-slate-400'}>
        {icon}
      </div>
      <span className={`font-medium text-sm ${active ? 'text-white' : ''}`}>{label}</span>
    </div>
  );
};

const SummaryCard = ({ color, iconColor, iconBg, value, title, subtitle, icon }) => {
  return (
    <div className={`${color} rounded-2xl p-4 flex flex-col justify-between`}>
      <div className={`${iconBg} w-10 h-10 rounded-full flex items-center justify-center ${iconColor} mb-4`}>
        {icon}
      </div>
      <div>
        <h4 className="text-2xl font-bold text-slate-800 mb-1">{value}</h4>
        <p className="text-sm font-medium text-slate-700 mb-1">{title}</p>
        <p className="text-[10px] font-medium text-blue-500">{subtitle}</p>
      </div>
    </div>
  );
};

export default App;

