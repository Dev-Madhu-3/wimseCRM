// src/components/Forms/FollowUpForm.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import Input from '../UI/Input';
import Select from '../UI/Select';
import Button from '../UI/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../UI/Card';

const FollowUpForm = ({ followUps, onAddFollowUp }) => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    followedBy: '',
    feedback: '',
    status: '',
    nextFollowUpDate: '',
    nextFollowUpTime: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddFollowUp(formData);
    setFormData({
      date: '',
      time: '',
      followedBy: '',
      feedback: '',
      status: '',
      nextFollowUpDate: '',
      nextFollowUpTime: ''
    });
  };

  const statusOptions = [
    { value: 'next follow', label: 'Next Follow' },
    { value: 'visit office', label: 'Visit Office' },
    { value: 'interested', label: 'Interested' },
    { value: 'not interested', label: 'Not Interested' },
    { value: 'converted', label: 'Converted' },
    { value: 'closed', label: 'Closed' }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Add New Follow-up</CardTitle>
          </CardHeader>
          <CardContent>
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

              <Input
                label="Followed By"
                name="followedBy"
                value={formData.followedBy}
                onChange={handleChange}
                placeholder="Name of the person who followed up"
                required
              />

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Feedback</label>
                <textarea
                  name="feedback"
                  value={formData.feedback}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter feedback from the follow-up"
                  required
                />
              </div>

              <Select
                label="Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                options={statusOptions}
                required
              />

              {formData.status !== 'converted' && formData.status !== 'closed' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Next Follow-up Date"
                    type="date"
                    name="nextFollowUpDate"
                    value={formData.nextFollowUpDate}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    label="Next Follow-up Time"
                    type="time"
                    name="nextFollowUpTime"
                    value={formData.nextFollowUpTime}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              <div className="flex justify-end mt-6">
                <Button type="submit">Add Follow-up</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      {followUps.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <h3 className="text-lg font-medium text-gray-900 mb-4">Previous Follow-ups</h3>
          <div className="space-y-4">
            {followUps.map((followUp, index) => (
              <Card key={index} className="border-l-4 border-indigo-500">
                <CardContent className="pt-4">
                  <div className="flex justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {format(new Date(followUp.date), 'dd MMM yyyy')} at {followUp.time}
                      </p>
                      <p className="text-sm text-gray-500">Followed by: {followUp.followedBy}</p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                      {followUp.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-700">{followUp.feedback}</p>
                  {followUp.nextFollowUpDate && (
                    <div className="mt-2 text-sm text-gray-500">
                      Next follow-up: {format(new Date(followUp.nextFollowUpDate), 'dd MMM yyyy')} at {followUp.nextFollowUpTime}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default FollowUpForm;