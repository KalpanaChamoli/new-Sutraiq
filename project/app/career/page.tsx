'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { MapPin, Clock, DollarSign, Users, Filter, Search, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

const jobListings = [
  {
    id: 1,
    title: 'Senior Full Stack Developer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120k - $150k',
    description: 'We are looking for an experienced full stack developer to join our growing team. You will work on cutting-edge projects using React, Node.js, and cloud technologies.',
    requirements: ['5+ years experience', 'React & Node.js', 'AWS/GCP knowledge', 'TypeScript'],
    posted: '2 days ago',
  },
  {
    id: 2,
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    salary: '$80k - $100k',
    description: 'Join our design team to create beautiful and intuitive user experiences. You will work closely with our development team to bring designs to life.',
    requirements: ['3+ years experience', 'Figma expertise', 'User research skills', 'Portfolio required'],
    posted: '3 days ago',
  },
  {
    id: 3,
    title: 'AI/ML Engineer',
    department: 'AI/ML',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$140k - $180k',
    description: 'Build and deploy machine learning models and AI solutions. Work with cutting-edge technologies to solve complex business problems.',
    requirements: ['Python expertise', 'TensorFlow/PyTorch', 'PhD preferred', 'Research background'],
    posted: '5 days ago',
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$110k - $140k',
    description: 'Manage and optimize our cloud infrastructure. Implement CI/CD pipelines and ensure reliable, scalable deployments.',
    requirements: ['Docker/Kubernetes', 'AWS/Azure', 'CI/CD pipelines', '4+ years experience'],
    posted: '1 week ago',
  },
  {
    id: 5,
    title: 'Product Manager',
    department: 'Product',
    location: 'Remote',
    type: 'Full-time',
    salary: '$100k - $130k',
    description: 'Drive product strategy and roadmap. Work with cross-functional teams to deliver exceptional products to our clients.',
    requirements: ['Product management experience', 'Agile methodologies', 'Stakeholder management', 'Analytics skills'],
    posted: '1 week ago',
  },
  {
    id: 6,
    title: 'Marketing Specialist',
    department: 'Marketing',
    location: 'Los Angeles, CA',
    type: 'Part-time',
    salary: '$50k - $70k',
    description: 'Help grow our brand presence and generate leads through digital marketing campaigns and content creation.',
    requirements: ['Digital marketing', 'Content creation', 'SEO/SEM', 'Social media'],
    posted: '2 weeks ago',
  },
];

const departments = ['All', 'Engineering', 'Design', 'AI/ML', 'Infrastructure', 'Product', 'Marketing'];
const locations = ['All', 'Remote', 'San Francisco, CA', 'New York, NY', 'Austin, TX', 'Los Angeles, CA'];
const jobTypes = ['All', 'Full-time', 'Part-time', 'Contract'];

export default function Career() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  const filteredJobs = jobListings.filter(job => {
    return (
      (searchTerm === '' || job.title.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedDepartment === 'All' || job.department === selectedDepartment) &&
      (selectedLocation === 'All' || job.location === selectedLocation) &&
      (selectedType === 'All' || job.type === selectedType)
    );
  });

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Join Our <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">Team</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
              Be part of an innovative team that's shaping the future of technology. We offer competitive salaries, great benefits, and the opportunity to work on cutting-edge projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center bg-white/10 px-4 py-2 rounded-lg">
                <Users className="h-5 w-5 mr-2" />
                <span>50+ Team Members</span>
              </div>
              <div className="flex items-center bg-white/10 px-4 py-2 rounded-lg">
                <MapPin className="h-5 w-5 mr-2" />
                <span>Remote-First Culture</span>
              </div>
              <div className="flex items-center bg-white/10 px-4 py-2 rounded-lg">
                <DollarSign className="h-5 w-5 mr-2" />
                <span>Competitive Salary</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      placeholder="Search jobs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger className="w-full sm:w-48">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map(dept => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                    <SelectTrigger className="w-full sm:w-48">
                      <MapPin className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Location" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map(location => (
                        <SelectItem key={location} value={location}>{location}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="w-full sm:w-48">
                      <Clock className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Job Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {jobTypes.map(type => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Job Cards */}
          <div className="space-y-6">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      <div className="flex-1">
                        <CardTitle className="text-xl font-bold text-slate-900 mb-2">
                          {job.title}
                        </CardTitle>
                        <div className="flex flex-wrap gap-3 text-sm text-slate-600">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {job.type}
                          </div>
                          <div className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-1" />
                            {job.salary}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge variant="secondary">{job.department}</Badge>
                        <span className="text-sm text-slate-500">{job.posted}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-slate-600 mb-4">
                      {job.description}
                    </CardDescription>
                    <div className="mb-4">
                      <h4 className="font-semibold text-slate-900 mb-2">Requirements:</h4>
                      <div className="flex flex-wrap gap-2">
                        {job.requirements.map((req, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {req}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button className="bg-blue-600 hover:bg-blue-700 flex-1 sm:flex-none">
                        Apply Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                      <Button variant="outline" className="flex-1 sm:flex-none">
                        Learn More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No jobs found</h3>
              <p className="text-slate-600">
                Try adjusting your search criteria or check back later for new opportunities.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Why Work With Us?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We believe in creating an environment where our team can thrive and do their best work.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Competitive Salary',
                description: 'Market-leading compensation with regular reviews and bonuses.',
              },
              {
                title: 'Health Benefits',
                description: 'Comprehensive health, dental, and vision coverage for you and your family.',
              },
              {
                title: 'Remote Work',
                description: 'Flexible work arrangements with remote-first culture.',
              },
              {
                title: 'Professional Growth',
                description: 'Continuous learning opportunities and career development programs.',
              },
              {
                title: 'Work-Life Balance',
                description: 'Flexible hours and unlimited PTO to maintain healthy work-life balance.',
              },
              {
                title: 'Cutting-edge Projects',
                description: 'Work on innovative projects using the latest technologies.',
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center h-full">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{benefit.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}