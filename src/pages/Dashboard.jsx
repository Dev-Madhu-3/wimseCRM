// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLeadManagement } from '../hooks/useLeadManagement';
import LeadList from '../components/Dashboard/LeadList';
import StatsCards from '../components/Dashboard/StatsCards';
import Button from '../components/UI/Button';
import AdvancedFilters from '../components/UI/AdvancedFilters';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { getAllLeads } = useLeadManagement();
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    source: '',
    branch: '',
    dateFrom: '',
    dateTo: '',
    location: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const allLeads = getAllLeads();
    setLeads(allLeads);
    setFilteredLeads(allLeads);
  }, [getAllLeads]);

  useEffect(() => {
    let result = leads;

    // Apply search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(lead => 
        lead.mobile.includes(term) || 
        (lead.studentDetails.name && lead.studentDetails.name.toLowerCase().includes(term)) ||
        (lead.studentDetails.email && lead.studentDetails.email.toLowerCase().includes(term)) ||
        (lead.studentDetails.location && lead.studentDetails.location.toLowerCase().includes(term)) ||
        (lead.leadDetails.handle && lead.leadDetails.handle.toLowerCase().includes(term))
      );
    }

    // Apply filters
    if (filters.status) {
      result = result.filter(lead => {
        if (!lead.followUps || lead.followUps.length === 0) return false;
        const lastFollowUp = lead.followUps[lead.followUps.length - 1];
        return lastFollowUp.status === filters.status;
      });
    }

    if (filters.source) {
      result = result.filter(lead => 
        lead.leadDetails.source === filters.source
      );
    }

    if (filters.branch) {
      result = result.filter(lead => 
        lead.leadDetails.branch === filters.branch
      );
    }

    if (filters.location) {
      result = result.filter(lead => 
        lead.studentDetails.location && 
        lead.studentDetails.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.dateFrom) {
      result = result.filter(lead => {
        const leadDate = new Date(lead.leadDetails.date);
        const fromDate = new Date(filters.dateFrom);
        return leadDate >= fromDate;
      });
    }

    if (filters.dateTo) {
      result = result.filter(lead => {
        const leadDate = new Date(lead.leadDetails.date);
        const toDate = new Date(filters.dateTo);
        return leadDate <= toDate;
      });
    }

    setFilteredLeads(result);
  }, [searchTerm, filters, leads]);

  const handleCreateNewLead = () => {
    navigate('/');
  };

  const handleClearFilters = () => {
    setFilters({
      status: '',
      source: '',
      branch: '',
      dateFrom: '',
      dateTo: '',
      location: ''
    });
    setSearchTerm('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Lead Dashboard</h1>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <Button 
            variant="outline" 
            onClick={() => setShowFilters(!showFilters)}
          >
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </Button>
          <Button onClick={handleCreateNewLead}>
            Create New Lead
          </Button>
        </div>
      </div>

      {showFilters && (
        <AdvancedFilters 
          filters={filters} 
          setFilters={setFilters} 
          onClear={handleClearFilters}
        />
      )}

      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by name, mobile, email, location, or handle..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
          <svg 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
            />
          </svg>
        </div>
      </div>

      <StatsCards leads={filteredLeads} />
      
      <div className="mt-8 bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-800">
            All Leads ({filteredLeads.length})
          </h2>
          {(searchTerm || Object.values(filters).some(val => val)) && (
            <Button variant="outline" size="sm" onClick={handleClearFilters}>
              Clear All Filters
            </Button>
          )}
        </div>
        <LeadList leads={filteredLeads} />
      </div>
    </motion.div>
  );
};

export default Dashboard;