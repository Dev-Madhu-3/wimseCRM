// src/components/Forms/CourseInterestForm.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Input from '../UI/Input';
import Select from '../UI/Select';
import Button from '../UI/Button';

const CourseInterestForm = ({ initialData, onSave }) => {
  const [formData, setFormData] = useState({
    course: '',
    specialization: '',
    mode: '',
    qualification: '',
    status: '',
    year: ''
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

  const courseOptions = [
    { value: 'b.sc', label: 'B.Sc' },
    { value: 'b.com', label: 'B.Com' },
    { value: 'b.a', label: 'B.A' },
    { value: 'b.tech', label: 'B.Tech' },
    { value: 'bba', label: 'BBA' },
    { value: 'mba', label: 'MBA' },
    { value: 'm.sc', label: 'M.Sc' },
    { value: 'm.a', label: 'M.A' },
    { value: 'other', label: 'Other' }
  ];

  const specializationOptions = {
    'b.sc': [
      { value: 'computer science', label: 'Computer Science' },
      { value: 'mathematics', label: 'Mathematics' },
      { value: 'physics', label: 'Physics' },
      { value: 'chemistry', label: 'Chemistry' },
      { value: 'biology', label: 'Biology' },
      { value: 'other', label: 'Other' }
    ],
    'b.com': [
      { value: 'general', label: 'General' },
      { value: 'computer applications', label: 'Computer Applications' },
      { value: 'honors', label: 'Honors' }
    ],
    'b.a': [
      { value: 'english', label: 'English' },
      { value: 'economics', label: 'Economics' },
      { value: 'history', label: 'History' },
      { value: 'political science', label: 'Political Science' }
    ],
    'b.tech': [
      { value: 'computer science', label: 'Computer Science' },
      { value: 'electronics', label: 'Electronics' },
      { value: 'mechanical', label: 'Mechanical' },
      { value: 'civil', label: 'Civil' }
    ],
    'bba': [
      { value: 'general', label: 'General' },
      { value: 'computer applications', label: 'Computer Applications' },
      { value: 'international business', label: 'International Business' }
    ],
    'mba': [
      { value: 'finance', label: 'Finance' },
      { value: 'marketing', label: 'Marketing' },
      { value: 'hr', label: 'Human Resources' },
      { value: 'operations', label: 'Operations' }
    ],
    'm.sc': [
      { value: 'computer science', label: 'Computer Science' },
      { value: 'mathematics', label: 'Mathematics' },
      { value: 'physics', label: 'Physics' },
      { value: 'chemistry', label: 'Chemistry' }
    ],
    'm.a': [
      { value: 'english', label: 'English' },
      { value: 'economics', label: 'Economics' },
      { value: 'history', label: 'History' },
      { value: 'political science', label: 'Political Science' }
    ],
    'other': [
      { value: 'other', label: 'Other' }
    ]
  };

  const modeOptions = [
    { value: 'distance', label: 'Distance' },
    { value: 'regular', label: 'Regular' },
    { value: 'online', label: 'Online' }
  ];

  const qualificationOptions = [
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'undergraduate', label: 'Undergraduate' },
    { value: 'postgraduate', label: 'Postgraduate' },
    { value: 'diploma', label: 'Diploma' },
    { value: 'other', label: 'Other' }
  ];

  const statusOptions = [
    { value: 'pass', label: 'Pass' },
    { value: 'pursuing', label: 'Pursuing' },
    { value: 'fail', label: 'Fail' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Course"
            name="course"
            value={formData.course}
            onChange={handleChange}
            options={courseOptions}
            required
          />
          <Select
            label="Specialization"
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            options={formData.course ? specializationOptions[formData.course] || [] : ["something"]}
            required
          />
        </div>

        <Select
          label="Mode"
          name="mode"
          value={formData.mode}
          onChange={handleChange}
          options={modeOptions}
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            label="Qualification"
            name="qualification"
            value={formData.qualification}
            onChange={handleChange}
            options={qualificationOptions}
            required
          />
          <Select
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={statusOptions}
            required
          />
          <Input
            label="Year"
            name="year"
            value={formData.year}
            onChange={handleChange}
            placeholder="e.g., 2015-2017"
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

export default CourseInterestForm;