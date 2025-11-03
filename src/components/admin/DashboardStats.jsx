import { FileText, MessageSquare, Mail, TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ icon: Icon, title, value, subtitle, trend, trendValue }) => {
  const isPositive = trend === 'up';

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
          {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
        </div>
        <div className="p-3 bg-primary/10 rounded-lg">
          <Icon size={24} className="text-primary" />
        </div>
      </div>

      {trend && trendValue && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1 text-sm">
            {isPositive ? (
              <TrendingUp size={16} className="text-green-600" />
            ) : (
              <TrendingDown size={16} className="text-red-600" />
            )}
            <span className={isPositive ? 'text-green-600' : 'text-red-600'}>
              {trendValue}%
            </span>
            <span className="text-gray-600">vs last month</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default function DashboardStats({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <StatCard
        icon={FileText}
        title="Total Posts"
        value={stats.totalPosts}
        subtitle={`${stats.publishedPosts} published, ${stats.draftPosts} drafts`}
      />
      <StatCard
        icon={MessageSquare}
        title="Comments"
        value={stats.totalComments}
        subtitle="All comments are published"
      />
      <StatCard
        icon={Mail}
        title="Subscribers"
        value={stats.newsletterSubscribers}
        subtitle="Newsletter subscribers"
      />
    </div>
  );
}
