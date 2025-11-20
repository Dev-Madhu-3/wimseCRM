// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLeadManagement } from '../hooks/useLeadManagement';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';

const Home = () => {
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const { getLeadByMobile } = useLeadManagement();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate mobile number
    if (!mobile || mobile.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    
    setError('');
    
    // Check if lead exists
    const lead = getLeadByMobile(mobile);
    
    if (lead) {
      // Navigate to existing lead
      navigate(`/lead/${mobile}`);
    } else {
      // Create new lead
      navigate(`/lead/${mobile}?new=true`);
    }
  };

  return (
    <motion.div 
      className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-2xl font-bold text-center text-indigo-700 mb-6">WIMSE CRM</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <Input
            label="Enter Mobile Number"
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
            placeholder="10-digit mobile number"
            maxLength={10}
            error={error}
          />
        </div>
        
        <Button 
          type="submit" 
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition duration-300"
        >
          Search / Create Lead
        </Button>
      </form>
      
      <div className="mt-8 text-center">
        <p className="text-gray-600 mb-4">Quick Actions</p>
        <div className="flex justify-center space-x-4">
          <Button 
            variant="outline"
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 border border-indigo-600 text-indigo-600 hover:bg-indigo-50 rounded-lg transition duration-300"
          >
            View Dashboard
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default Home;