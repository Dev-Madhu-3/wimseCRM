// src/components/Forms/StudentDetailsForm.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Input from '../UI/Input';
import Button from '../UI/Button';

const StudentDetailsForm = ({ initialData, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    whatsapp: '',
    email: '',
    location: ''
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Student's full name"
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Mobile Number"
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '');
              setFormData(prev => ({ ...prev, mobile: value }));
            }}
            placeholder="10-digit mobile number"
            maxLength={10}
            required
          />
          <Input
            label="WhatsApp Number"
            type="tel"
            name="whatsapp"
            value={formData.whatsapp}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '');
              setFormData(prev => ({ ...prev, whatsapp: value }));
            }}
            placeholder="10-digit WhatsApp number"
            maxLength={10}
          />
        </div>

        <Input
          label="Email ID"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="student@example.com"
        />

        <Input
          label="Location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="City, State"
          required
        />

        <div className="flex justify-end mt-6">
          <Button type="submit">Save Details</Button>
        </div>
      </form>
    </motion.div>
  );
};

export default StudentDetailsForm;