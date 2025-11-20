// src/pages/Analytics.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLeadManagement } from '../hooks/useLeadManagement';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import StatsCards from '../components/Dashboard/StatsCards';
import {Card} from '../components/UI/Card';
import { CardContent, CardHeader, CardTitle } from '../components/UI/Card';

const Analytics = () => {
  const { getAllLeads } = useLeadManagement();
  const [leads, setLeads] = useState([]);
  const [timeRange, setTimeRange] = useState('month');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const allLeads = getAllLeads();
    setLeads(allLeads);
    setLoading(false);
  }, [getAllLeads]);

  // Prepare data for charts
  const getLeadSourceData = () => {
    const sourceCounts = {};
    leads.forEach(lead => {
      const source = lead.leadDetails?.source || 'Unknown';
      sourceCounts[source] = (sourceCounts[source] || 0) + 1;
    });
    
    return Object.entries(sourceCounts).map(([name, value]) => ({ name, value }));
  };

  const getConversionData = () => {
    const conversionCounts = {};
    leads.forEach(lead => {
      if (lead.followUps && lead.followUps.length > 0) {
        const lastStatus = lead.followUps[lead.followUps.length - 1].status;
        conversionCounts[lastStatus] = (conversionCounts[lastStatus] || 0) + 1;
      } else {
        conversionCounts['New'] = (conversionCounts['New'] || 0) + 1;
      }
    });
    
    return Object.entries(conversionCounts).map(([name, value]) => ({ name, value }));
  };

  const getFollowUpTrendData = () => {
    // Group follow-ups by date
    const followUpCounts = {};
    leads.forEach(lead => {
      if (lead.followUps) {
        lead.followUps.forEach(followUp => {
          const date = followUp.date;
          if (!followUpCounts[date]) {
            followUpCounts[date] = 0;
          }
          followUpCounts[date]++;
        });
      }
    });
    
    // Convert to array and sort by date
    return Object.entries(followUpCounts)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(-10); // Get last 10 days
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Analytics Dashboard</h1>
        <div className="mt-4 md:mt-0">
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
        </div>
      </div>

      <StatsCards leads={leads} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Lead Sources Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Lead Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={getLeadSourceData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Conversion Funnel Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Conversion Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={getConversionData()}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {getConversionData().map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Follow-up Trends Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Follow-up Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={getFollowUpTrendData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="count" stroke="#82ca9d" activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Courses Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Popular Courses</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={getLeadSourceData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#00C49F" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
};

export default Analytics;