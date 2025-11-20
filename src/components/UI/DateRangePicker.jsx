// src/components/UI/DateRangePicker.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import Input from './Input';
import Button from './Button';

const DateRangePicker = ({ startDate, endDate, onStartDateChange, onEndDateChange, onClear }) => {
  return (
    <motion.div 
      className="flex flex-col sm:flex-row gap-4 items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex-1">
        <Input
          label="From"
          type="date"
          value={startDate}
          onChange={(e) => onStartDateChange(e.target.value)}
        />
      </div>
      
      <div className="flex items-center justify-center text-gray-500 my-2 sm:my-0">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </div>
      
      <div className="flex-1">
        <Input
          label="To"
          type="date"
          value={endDate}
          onChange={(e) => onEndDateChange(e.target.value)}
        />
      </div>
      
      {(startDate || endDate) && (
        <Button 
          variant="outline" 
          size="sm" 
          onClick={onClear}
          className="mt-6 sm:mt-0"
        >
          Clear
        </Button>
      )}
    </motion.div>
  );
};

export default DateRangePicker;