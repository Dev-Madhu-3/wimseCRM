// src/components/Forms/LeadDetailsForm.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Input from '../UI/Input';
import Select from '../UI/Select';
import Button from '../UI/Button';

const LeadDetailsForm = ({ initialData, onSave }) => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    source: '',
    subSource: '',
    handle: '',
    branch: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const sourceOptions = [
    { value: 'meta leads', label: 'Meta Leads' },
    { value: 'google ads', label: 'Google Ads' },
    { value: 'referral', label: 'Referral' },
    { value: 'website', label: 'Website' },
    { value: 'other', label: 'Other' }
  ];

  const subSourceOptions = {
    'meta leads': [
      { value: 'instagram', label: 'Instagram' },
      { value: 'facebook', label: 'Facebook' }
    ],
    'google ads': [
      { value: 'search', label: 'Search' },
      { value: 'display', label: 'Display' }
    ],
    'referral': [
      { value: 'student', label: 'Student' },
      { value: 'faculty', label: 'Faculty' }
    ],
    'website': [
      { value: 'contact form', label: 'Contact Form' },
      { value: 'chat', label: 'Chat' }
    ],
    'other': [
      { value: 'other', label: 'Other' }
    ]
  };

  const branchOptions = [
    { value: 'Nellore', label: 'Nellore' },
    { value: 'Hyderabad', label: 'Hyderabad' },
    { value: 'Chennai', label: 'Chennai' },
    { value: 'Bangalore', label: 'Bangalore' },
    { value: 'Other', label: 'Other' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
          <Input
            label="Time"
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          />
        </div>

        <Select
          label="Source"
          name="source"
          value={formData.source}
          onChange={handleChange}
          options={sourceOptions}
          required
        />

        {formData.source && (
          <Select
            label="Sub Source"
            name="subSource"
            value={formData.subSource}
            onChange={handleChange}
            options={subSourceOptions[formData.source] || []}
            required
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Handle"
            name="handle"
            value={formData.handle}
            onChange={handleChange}
            placeholder="Person handling this lead"
            required
          />
          <Select
            label="Branch"
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            options={branchOptions}
            required
          />
        </div>

        <div className="flex justify-end mt-6">
          <Button type="submit">Save Details</Button>
        </div>
      </form>
    </motion.div>
  );
};

export default LeadDetailsForm;