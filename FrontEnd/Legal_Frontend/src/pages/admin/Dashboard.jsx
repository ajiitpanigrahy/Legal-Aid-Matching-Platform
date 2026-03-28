import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { FaUsers, FaBalanceScale, FaBuilding, FaBriefcase, FaCheckCircle } from 'react-icons/fa';

const Dashboard = () => {
  // Dummy Data for Line Chart
  const growthData = [
    { name: 'Jan', Users: 7000, Cases: 4000 },
    { name: 'Feb', Users: 8200, Cases: 4800 },
    { name: 'Mar', Users: 9500, Cases: 5200 },
    { name: 'Apr', Users: 10800, Cases: 6100 },
    { name: 'May', Users: 11500, Cases: 7000 },
    { name: 'Jun', Users: 12345, Cases: 8765 },
  ];

  // Dummy Data for Doughnut Chart
  const roleData = [
    { name: 'Citizens', value: 8500 },
    { name: 'Lawyers', value: 2100 },
    { name: 'NGOs', value: 150 },
  ];
  const COLORS = ['#3b82f6', '#1e40af', '#0f172a'];

  const metrics = [
    { title: "Total Users", value: "12,345", icon: <FaUsers />, color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Total Lawyers", value: "2,100", icon: <FaBalanceScale />, color: "text-indigo-600", bg: "bg-indigo-50" },
    { title: "Total NGOs", value: "150", icon: <FaBuilding />, color: "text-emerald-600", bg: "bg-emerald-50" },
    { title: "Total Cases", value: "8,765", icon: <FaBriefcase />, color: "text-purple-600", bg: "bg-purple-50" },
    { title: "Resolved Cases", value: "4,890", icon: <FaCheckCircle />, color: "text-green-600", bg: "bg-green-50" },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* 1. KEY METRICS CARDS */}
      <h2 className="text-xl font-bold text-slate-800">Key Metrics</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {metrics.map((item, index) => (
          <div key={index} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <p className="text-sm font-semibold text-slate-500">{item.title}</p>
              <div className={`p-2 rounded-lg ${item.bg} ${item.color}`}>
                {item.icon}
              </div>
            </div>
            <h3 className="text-3xl font-extrabold text-slate-900">{item.value}</h3>
          </div>
        ))}
      </div>

      {/* 2. CHARTS SECTION */}
      <h2 className="text-xl font-bold text-slate-800 pt-4">Platform Overview</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Line Chart (Growth Trends) */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-800 mb-6">User & Case Growth Trends</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} />
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="Users" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Cases" stroke="#94a3b8" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Doughnut Chart (Role Distribution) */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">User Role Distribution</h3>
          <div className="h-[300px] w-full flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="80%">
              <PieChart>
                <Pie data={roleData} innerRadius={80} outerRadius={110} paddingAngle={5} dataKey="value" stroke="none">
                  {roleData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
            {/* Custom Legend */}
            <div className="flex gap-4 mt-2">
              {roleData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                  {entry.name}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;