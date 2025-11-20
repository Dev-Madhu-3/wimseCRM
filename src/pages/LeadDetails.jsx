// src/pages/LeadDetails.jsx
import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLeadManagement } from '../hooks/useLeadManagement';
import LeadDetailsForm from '../components/Forms/LeadDetailsForm';
import StudentDetailsForm from '../components/Forms/StudentDetailsForm';
import CourseInterestForm from '../components/Forms/CourseInterestForm';
import FollowUpForm from '../components/Forms/FollowUpForm';
import Button from '../components/UI/Button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/UI/Tabs';

const LeadDetails = () => {
  const { mobile } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const isNewLead = location.search.includes('new=true');
  const { getLeadByMobile, createLead, updateLead } = useLeadManagement();
  
  const [lead, setLead] = useState(null);
  const [activeTab, setActiveTab] = useState('lead');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (mobile) {
      const existingLead = getLeadByMobile(mobile);
      
      if (existingLead) {
        setLead(existingLead);
      } else if (isNewLead) {
        // Initialize a new lead
        const newLead = {
          mobile,
          leadDetails: {},
          studentDetails: {},
          courseInterest: {},
          followUps: []
        };
        setLead(newLead);
      }
      
      setIsLoading(false);
    }
  }, [mobile, isNewLead, getLeadByMobile]);

  const handleSaveLead = () => {
    if (isNewLead) {
      createLead(lead);
    } else {
      updateLead(lead);
    }
    navigate('/dashboard');
  };

  const updateLeadDetails = (details) => {
    setLead(prev => ({ ...prev, leadDetails: details }));
  };

  const updateStudentDetails = (details) => {
    setLead(prev => ({ ...prev, studentDetails: details }));
  };

  const updateCourseInterest = (details) => {
    setLead(prev => ({ ...prev, courseInterest: details }));
  };

  const addFollowUp = (followUp) => {
    setLead(prev => ({ 
      ...prev, 
      followUps: [...prev.followUps, followUp] 
    }));
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
        <h2 className="text-xl font-bold text-red-600 mb-4">Lead Not Found</h2>
        <Button onClick={() => navigate('/')}>Go Back</Button>
      </div>
    );
  }

  return (
    <motion.div 
      className="max-w-4xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">
              {isNewLead ? 'Create New Lead' : 'Lead Details'}
            </h2>
            <div className="flex space-x-2">
              <Button 
                variant="outline" 
                onClick={() => navigate('/dashboard')}
              >
                Back to Dashboard
              </Button>
              <Button onClick={handleSaveLead}>
                {isNewLead ? 'Create Lead' : 'Update Lead'}
              </Button>
            </div>
          </div>
          <p className="text-gray-600 mt-1">Mobile: {mobile}</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="lead">Lead Details</TabsTrigger>
            <TabsTrigger value="student">Student Info</TabsTrigger>
            <TabsTrigger value="course">Course Interest</TabsTrigger>
            <TabsTrigger value="followup">Follow-ups</TabsTrigger>
          </TabsList>
          
          <TabsContent value="lead" className="p-6">
            <LeadDetailsForm 
              initialData={lead.leadDetails} 
              onSave={updateLeadDetails} 
            />
          </TabsContent>
          
          <TabsContent value="student" className="p-6">
            <StudentDetailsForm 
              initialData={lead.studentDetails} 
              onSave={updateStudentDetails} 
            />
          </TabsContent>
          
          <TabsContent value="course" className="p-6">
            <CourseInterestForm 
              initialData={lead.courseInterest} 
              onSave={updateCourseInterest} 
            />
          </TabsContent>
          
          <TabsContent value="followup" className="p-6">
            <FollowUpForm 
              followUps={lead.followUps} 
              onAddFollowUp={addFollowUp} 
            />
          </TabsContent>
        </Tabs>
      </div>
    </motion.div>
  );
};

export default LeadDetails;