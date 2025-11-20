// src/pages/Settings.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocalStorage } from '../hooks/useLocalStorage';
// import Card from '../components/UI/Card';
import { CardContent, CardHeader, Card, CardTitle } from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
// import Tabs from '../components/UI/Tabs';
import {Tabs, TabsContent, TabsList, TabsTrigger } from '../components/UI/Tabs';

const Settings = () => {
  const [sources, setSources] = useLocalStorage('crm-sources', [
    { value: 'meta leads', label: 'Meta Leads' },
    { value: 'google ads', label: 'Google Ads' },
    { value: 'referral', label: 'Referral' },
    { value: 'website', label: 'Website' },
    { value: 'other', label: 'Other' }
  ]);
  
  const [branches, setBranches] = useLocalStorage('crm-branches', [
    { value: 'Nellore', label: 'Nellore' },
    { value: 'Hyderabad', label: 'Hyderabad' },
    { value: 'Chennai', label: 'Chennai' },
    { value: 'Bangalore', label: 'Bangalore' },
    { value: 'Other', label: 'Other' }
  ]);
  
  const [courses, setCourses] = useLocalStorage('crm-courses', [
    { value: 'b.sc', label: 'B.Sc' },
    { value: 'b.com', label: 'B.Com' },
    { value: 'b.a', label: 'B.A' },
    { value: 'b.tech', label: 'B.Tech' },
    { value: 'bba', label: 'BBA' },
    { value: 'mba', label: 'MBA' },
    { value: 'm.sc', label: 'M.Sc' },
    { value: 'm.a', label: 'M.A' },
    { value: 'other', label: 'Other' }
  ]);
  
  const [newSource, setNewSource] = useState({ value: '', label: '' });
  const [newBranch, setNewBranch] = useState({ value: '', label: '' });
  const [newCourse, setNewCourse] = useState({ value: '', label: '' });

  const handleAddSource = () => {
    if (newSource.value && newSource.label) {
      setSources([...sources, newSource]);
      setNewSource({ value: '', label: '' });
    }
  };

  const handleAddBranch = () => {
    if (newBranch.value && newBranch.label) {
      setBranches([...branches, newBranch]);
      setNewBranch({ value: '', label: '' });
    }
  };

  const handleAddCourse = () => {
    if (newCourse.value && newCourse.label) {
      setCourses([...courses, newCourse]);
      setNewCourse({ value: '', label: '' });
    }
  };

  const handleDeleteSource = (index) => {
    const newSources = [...sources];
    newSources.splice(index, 1);
    setSources(newSources);
  };

  const handleDeleteBranch = (index) => {
    const newBranches = [...branches];
    newBranches.splice(index, 1);
    setBranches(newBranches);
  };

  const handleDeleteCourse = (index) => {
    const newCourses = [...courses];
    newCourses.splice(index, 1);
    setCourses(newCourses);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="text-gray-600">Configure your CRM settings and options</p>
      </div>

      <Tabs defaultValue="sources" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="sources">Lead Sources</TabsTrigger>
          <TabsTrigger value="branches">Branches</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
        </TabsList>
        
        <TabsContent value="sources" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Manage Lead Sources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Source Value"
                    value={newSource.value}
                    onChange={(e) => setNewSource({...newSource, value: e.target.value})}
                    placeholder="e.g., social media"
                  />
                  <Input
                    label="Source Label"
                    value={newSource.label}
                    onChange={(e) => setNewSource({...newSource, label: e.target.value})}
                    placeholder="e.g., Social Media"
                  />
                </div>
                <Button onClick={handleAddSource}>Add Source</Button>
              </div>
              
              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Existing Sources</h3>
                <div className="space-y-2">
                  {sources.map((source, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div>
                        <span className="font-medium">{source.label}</span>
                        <span className="text-gray-500 text-sm ml-2">({source.value})</span>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDeleteSource(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Delete
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="branches" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Manage Branches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Branch Value"
                    value={newBranch.value}
                    onChange={(e) => setNewBranch({...newBranch, value: e.target.value})}
                    placeholder="e.g., new-york"
                  />
                  <Input
                    label="Branch Label"
                    value={newBranch.label}
                    onChange={(e) => setNewBranch({...newBranch, label: e.target.value})}
                    placeholder="e.g., New York"
                  />
                </div>
                <Button onClick={handleAddBranch}>Add Branch</Button>
              </div>
              
              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Existing Branches</h3>
                <div className="space-y-2">
                  {branches.map((branch, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div>
                        <span className="font-medium">{branch.label}</span>
                        <span className="text-gray-500 text-sm ml-2">({branch.value})</span>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDeleteBranch(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Delete
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="courses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Manage Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Course Value"
                    value={newCourse.value}
                    onChange={(e) => setNewCourse({...newCourse, value: e.target.value})}
                    placeholder="e.g., b.tech"
                  />
                  <Input
                    label="Course Label"
                    value={newCourse.label}
                    onChange={(e) => setNewCourse({...newCourse, label: e.target.value})}
                    placeholder="e.g., B.Tech"
                  />
                </div>
                <Button onClick={handleAddCourse}>Add Course</Button>
              </div>
              
              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Existing Courses</h3>
                <div className="space-y-2">
                  {courses.map((course, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div>
                        <span className="font-medium">{course.label}</span>
                        <span className="text-gray-500 text-sm ml-2">({course.value})</span>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDeleteCourse(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Delete
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
};

export default Settings;