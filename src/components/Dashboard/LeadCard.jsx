// src/components/Dashboard/LeadCard.jsx
import { format } from 'date-fns';
import { motion } from 'framer-motion';

const LeadCard = ({ lead, onClick }) => {
  const getLastFollowUp = () => {
    if (!lead.followUps || lead.followUps.length === 0) return null;
    return lead.followUps[lead.followUps.length - 1];
  };

  const lastFollowUp = getLastFollowUp();
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'converted':
        return 'bg-green-100 text-green-800';
      case 'closed':
        return 'bg-red-100 text-red-800';
      case 'visit office':
        return 'bg-blue-100 text-blue-800';
      case 'next follow':
        return 'bg-yellow-100 text-yellow-800';
      case 'not interested':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-indigo-100 text-indigo-800';
    }
  };

  const getSourceColor = (source) => {
    switch (source) {
      case 'meta leads':
        return 'bg-purple-100 text-purple-800';
      case 'google ads':
        return 'bg-blue-100 text-blue-800';
      case 'referral':
        return 'bg-green-100 text-green-800';
      case 'website':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div 
      className="px-6 py-4 hover:bg-gray-50 cursor-pointer transition-colors duration-150 border-b border-gray-100"
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
            <span className="text-indigo-800 font-medium">
              {lead.studentDetails.name ? lead.studentDetails.name.charAt(0).toUpperCase() : lead.mobile.charAt(0)}
            </span>
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900">
              {lead.studentDetails.name || 'Unknown Name'}
            </div>
            <div className="text-sm text-gray-500">
              {lead.mobile}
              {lead.studentDetails.email && (
                <span className="ml-2">• {lead.studentDetails.email}</span>
              )}
            </div>
            <div className="flex items-center mt-1 space-x-2">
              {lead.leadDetails.source && (
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getSourceColor(lead.leadDetails.source)}`}>
                  {lead.leadDetails.source}
                </span>
              )}
              {lead.studentDetails.location && (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                  {lead.studentDetails.location}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          {lastFollowUp && (
            <div className="text-right hidden sm:block">
              <div className="text-sm text-gray-500">
                Last follow-up: {format(new Date(lastFollowUp.date), 'dd MMM yyyy')}
              </div>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(lastFollowUp.status)}`}>
                {lastFollowUp.status}
              </span>
            </div>
          )}
          <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
      
      {/* Mobile view for follow-up status */}
      {lastFollowUp && (
        <div className="mt-3 sm:hidden flex justify-between items-center">
          <div className="text-sm text-gray-500">
            Last follow-up: {format(new Date(lastFollowUp.date), 'dd MMM yyyy')}
          </div>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(lastFollowUp.status)}`}>
            {lastFollowUp.status}
          </span>
        </div>
      )}
    </motion.div>
  );
};

export default LeadCard;