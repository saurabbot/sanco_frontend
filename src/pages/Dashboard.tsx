import { 
  useOverview, 
  useDailyActivity, 
  useRecentSessions, 
  useLeads 
} from '@/features/analytics';
import { 
  LayoutDashboard, 
  Users, 
  MousePointer2, 
  BarChart3, 
  Clock, 
  UserPlus,
  MessageSquare,
  Activity
} from 'lucide-react';
import { cn } from '@/utils/cn';

export const Dashboard = () => {
  const { data: overview, isLoading: isOverviewLoading } = useOverview();
  const { data: activity, isLoading: isActivityLoading } = useDailyActivity();
  const { data: sessions, isLoading: isSessionsLoading } = useRecentSessions();
  const { data: leads, isLoading: isLeadsLoading } = useLeads();

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="text-secondary" size={32} />
          <h1 className="text-3xl font-bold text-primary">Overview</h1>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full border border-green-100 text-sm font-medium">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          {overview?.active_sessions || 0} Active Sessions
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Total Sessions" 
          value={overview?.total_sessions || 0} 
          icon={<Activity size={20} />} 
          loading={isOverviewLoading}
        />
        <StatCard 
          title="Total Leads" 
          value={overview?.total_leads || 0} 
          icon={<UserPlus size={20} />} 
          loading={isOverviewLoading}
          color="secondary"
        />
        <StatCard 
          title="Total Events" 
          value={overview?.total_events || 0} 
          icon={<MousePointer2 size={20} />} 
          loading={isOverviewLoading}
        />
        <StatCard 
          title="Avg. Duration" 
          value={`${Math.round((overview?.avg_session_duration || 0) / 60)}m`} 
          icon={<Clock size={20} />} 
          loading={isOverviewLoading}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Daily Activity Chart Placeholder */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-primary flex items-center gap-2">
              <BarChart3 size={18} className="text-secondary" />
              Daily Activity (Last 7 Days)
            </h3>
          </div>
          <div className="h-64 flex items-end justify-between gap-2 px-2">
            {isActivityLoading ? (
              <div className="w-full h-full flex items-center justify-center text-gray-400 italic">Loading activity...</div>
            ) : activity?.map((day, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                <div className="w-full relative flex flex-col items-center justify-end h-48 gap-1">
                  {/* Sessions Bar */}
                  <div 
                    className="w-full max-w-[12px] bg-primary/20 rounded-t-sm transition-all group-hover:bg-primary/40"
                    style={{ height: `${(day.sessions / (Math.max(...activity.map(d => d.sessions)) || 1)) * 100}%` }}
                  />
                  {/* Leads Bar */}
                  <div 
                    className="w-full max-w-[12px] bg-secondary rounded-t-sm absolute bottom-0 z-10"
                    style={{ height: `${(day.leads / (Math.max(...activity.map(d => d.sessions)) || 1)) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] text-gray-400 font-medium rotate-45 mt-2 origin-left whitespace-nowrap">
                  {new Date(day.date).toLocaleDateString(undefined, { weekday: 'short' })}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-10 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary/20 rounded-sm" />
              <span className="text-gray-500">Sessions</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-secondary rounded-sm" />
              <span className="text-gray-500">Leads Generated</span>
            </div>
          </div>
        </div>

        {/* Recent Leads */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-primary mb-6 flex items-center gap-2">
            <UserPlus size={18} className="text-secondary" />
            New Leads
          </h3>
          <div className="space-y-4">
            {isLeadsLoading ? (
              <div className="text-center py-10 text-gray-400 italic">Loading leads...</div>
            ) : leads?.slice(0, 5).map((lead) => (
              <div key={lead.id} className="flex items-center gap-4 p-3 hover:bg-accent/30 rounded-lg transition-colors border border-transparent hover:border-accent/50">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold">
                  {lead.name?.[0] || lead.email[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-primary truncate">{lead.name || 'Anonymous'}</p>
                  <p className="text-xs text-gray-400 truncate">{lead.email}</p>
                </div>
                <div className="text-[10px] text-gray-400 whitespace-nowrap">
                  {new Date(lead.created_at).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-xs font-bold text-primary hover:text-secondary border border-gray-100 rounded-lg transition-colors">
            VIEW ALL LEADS
          </button>
        </div>
      </div>

      {/* Recent Sessions Table */}
      <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
          <h3 className="font-bold text-primary flex items-center gap-2">
            <Activity size={18} className="text-secondary" />
            Recent Activity
          </h3>
          <button className="text-xs font-bold text-secondary hover:underline">REFRESH DATA</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-accent/50 text-gray-500 text-[10px] uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4 font-bold">Session ID</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold">Events</th>
                <th className="px-6 py-4 font-bold">Last Active</th>
                <th className="px-6 py-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isSessionsLoading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-400 italic">Loading sessions...</td>
                </tr>
              ) : sessions?.map((session) => (
                <tr key={session.id} className="hover:bg-accent/20 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-primary">Session #{session.id}</span>
                      <span className="text-[10px] text-gray-400 font-mono">{session.uuid?.slice(0, 8)}...</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {session.lead_email ? (
                      <span className="px-2 py-1 bg-green-50 text-green-700 rounded text-[10px] font-bold uppercase tracking-wider border border-green-100">
                        Lead Identified
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-gray-50 text-gray-500 rounded text-[10px] font-bold uppercase tracking-wider border border-gray-100">
                        Anonymous
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MousePointer2 size={14} className="text-secondary" />
                      {session.event_count} events
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock size={14} />
                      {new Date(session.last_activity).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-gray-400 hover:text-primary transition-colors">
                      <MessageSquare size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  loading?: boolean;
  color?: 'primary' | 'secondary';
}

const StatCard = ({ title, value, icon, loading, color = 'primary' }: StatCardProps) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className={cn(
        "p-2 rounded-lg",
        color === 'primary' ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"
      )}>
        {icon}
      </div>
    </div>
    {loading ? (
      <div className="h-8 w-24 bg-gray-100 animate-pulse rounded" />
    ) : (
      <p className="text-3xl font-bold text-primary mb-1">{value}</p>
    )}
    <p className="text-sm text-gray-500 font-medium">{title}</p>
  </div>
);
