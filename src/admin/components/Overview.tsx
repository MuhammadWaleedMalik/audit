import { Users, Briefcase, TrendingUp, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { mockJobs, mockUsers } from '../../utils/mockData';

export default function Overview() {
  const [userCount, setUserCount] = useState(mockUsers.length);
  const [jobCount, setJobCount] = useState(mockJobs.length);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [usersRes, jobsRes] = await Promise.all([
          api.get('/users').catch(() => ({ data: { success: false } })),
          api.get('/jobs').catch(() => ({ data: { success: false } }))
        ]);

        let totalUsers = mockUsers.length;
        let totalJobs = mockJobs.length;

        if (usersRes.data.success) {
          const apiUserCount = usersRes.data.count || usersRes.data.data?.length || 0;
          totalUsers += apiUserCount;
        }

        if (jobsRes.data.success) {
          const apiJobCount = jobsRes.data.count || jobsRes.data.data?.length || 0;
          totalJobs += apiJobCount;
        }

        setUserCount(totalUsers);
        setJobCount(totalJobs);
      } catch (error) {
        console.error('Failed to fetch stats, using mock defaults');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const stats = [
    { label: 'Total Users', value: userCount, icon: Users, color: 'bg-blue-500' },
    { label: 'Total Jobs', value: jobCount, icon: Briefcase, color: 'bg-green-500' },
    { label: 'Active Listings', value: jobCount, icon: TrendingUp, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-800">Dashboard Overview</h2>
        <p className="text-slate-600 mt-1">Welcome to your admin dashboard</p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-32 bg-white rounded-xl border border-slate-200">
          <Loader2 className="animate-spin h-8 w-8 text-blue-500" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-xl shadow-sm border border-slate-200 p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm font-medium">{stat.label}</p>
                    <p className="text-3xl font-bold text-slate-800 mt-2">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-slate-200 rounded-lg hover:border-blue-500 transition-colors cursor-pointer">
            <Users className="text-blue-500 mb-2" size={24} />
            <h4 className="font-semibold text-slate-800">Manage Users</h4>
            <p className="text-sm text-slate-600 mt-1">Add, edit, or remove users</p>
          </div>
          <div className="p-4 border border-slate-200 rounded-lg hover:border-green-500 transition-colors cursor-pointer">
            <Briefcase className="text-green-500 mb-2" size={24} />
            <h4 className="font-semibold text-slate-800">Manage Jobs</h4>
            <p className="text-sm text-slate-600 mt-1">Create and manage job listings</p>
          </div>
        </div>
      </div>
    </div>
  );
}
