// src/components/UI/AdvancedFilters.jsx
import { motion } from 'framer-motion';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import Select from './Select';
import Input from './Input';
import Button from './Button';

const AdvancedFilters = ({ filters, setFilters, onClear }) => {
  const [sources] = useLocalStorage('crm-sources', []);
  const [branches] = useLocalStorage('crm-branches', []);

  const statusOptions = [
    { value: 'next follow', label: 'Next Follow' },
    { value: 'visit office', label: 'Visit Office' },
    { value: 'interested', label: 'Interested' },
    { value: 'not interested', label: 'Not Interested' },
    { value: 'converted', label: 'Converted' },
    { value: 'closed', label: 'Closed' }
  ];

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-lg p-6 mb-6"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium text-gray-900">Advanced Filters</h3>
        <Button variant="outline" size="sm" onClick={onClear}>
          Clear Filters
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Select
          label="Status"
          name="status"
          value={filters.status}
          onChange={(e) => handleFilterChange('status', e.target.value)}
          options={statusOptions}
        />
        
        <Select
          label="Source"
          name="source"
          value={filters.source}
          onChange={(e) => handleFilterChange('source', e.target.value)}
          options={sources}
        />
        
        <Select
          label="Branch"
          name="branch"
          value={filters.branch}
          onChange={(e) => handleFilterChange('branch', e.target.value)}
          options={branches}
        />
        
        <Input
          label="Location"
          name="location"
          value={filters.location}
          onChange={(e) => handleFilterChange('location', e.target.value)}
          placeholder="Filter by location"
        />
        
        <Input
          label="Date From"
          type="date"
          name="dateFrom"
          value={filters.dateFrom}
          onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
        />
        
        <Input
          label="Date To"
          type="date"
          name="dateTo"
          value={filters.dateTo}
          onChange={(e) => handleFilterChange('dateTo', e.target.value)}
        />
      </div>
    </motion.div>
  );
};

export default AdvancedFilters;