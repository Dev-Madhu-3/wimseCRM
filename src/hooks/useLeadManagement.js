// src/hooks/useLeadManagement.js
import { useState, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';

export const useLeadManagement = () => {
  const [leads, setLeads] = useLocalStorage('educational-crm-leads', []);
  
  const createLead = (lead) => {
    const newLead = {
      ...lead,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setLeads(prev => [...prev, newLead]);
    return newLead;
  };
  
  const updateLead = (updatedLead) => {
    setLeads(prev => 
      prev.map(lead => lead.mobile === updatedLead.mobile ? updatedLead : lead)
    );
  };
  
  const deleteLead = (mobile) => {
    setLeads(prev => prev.filter(lead => lead.mobile !== mobile));
  };
  
  const getLeadByMobile = (mobile) => {
    return leads.find(lead => lead.mobile === mobile);
  };
  
  const getAllLeads = () => {
    return leads;
  };
  
  return {
    leads,
    createLead,
    updateLead,
    deleteLead,
    getLeadByMobile,
    getAllLeads
  };
};