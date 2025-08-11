'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, Tag } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of Web Development: Trends to Watch in 2024',
    content: 'Explore the latest trends shaping the future of web development, from AI integration to progressive web apps and beyond.',
    author: 'Sarah Johnson',
    image: 'https://images.pexels.com/photos/11035539/pexels-photo-11035539.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Web Development', 'Technology', 'Trends'],
    createdDate: '2024-01-15',
  },
  {
    id: 2,
    title: 'Building Scalable Mobile Apps with React Native',
    content: 'Learn best practices for developing high-performance mobile applications that can scale with your growing user base.',
    author: 'Michael Chen',
    image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Mobile Development', 'React Native', 'Scaling'],
    createdDate: '2024-01-10',
  },
  {
    id: 3,
    title: 'AI in Business: Practical Applications and Implementation',
    content: 'Discover how artificial intelligence is transforming businesses across industries and how you can leverage AI for growth.',
    author: 'Emily Rodriguez',
    image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Artificial Intelligence', 'Business', 'Implementation'],
    createdDate: '2024-01-08',
  },
  {
    id: 4,
    title: 'Cloud Migration: A Complete Guide for Enterprises',
    content: 'Step-by-step guide to successful cloud migration, including planning, execution, and optimization strategies.',
    author: 'David Kim',
    image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Cloud Computing', 'Migration', 'Enterprise'],
    createdDate: '2024-01-05',
  },
  {
    id: 5,
    title: 'UX Design Principles for Modern Web Applications',
    content: 'Essential UX design principles that every developer should know to create engaging and user-friendly applications.',
    author: 'Lisa Park',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['UX Design', 'Web Development', 'User Experience'],
    createdDate: '2024-01-03',
  },
  {
    id: 6,
    title: 'Cybersecurity Best Practices for Small Businesses',
    content: 'Protect your business from cyber threats with these essential security measures and best practices.',
    author: 'Robert Taylor',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Cybersecurity', 'Security', 'Small Business'],
    createdDate: '2024-01-01',
  },
];

export default function Blogs() {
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
              Our <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">Blog</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Stay updated with the latest insights, trends, and best practices in technology and software development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          <Tag className="h-3 w-3 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <CardTitle className="text-xl font-bold hover:text-blue-600 transition-colors">
                      <Link href={`/blogs/${post.id}`}>
                        {post.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-slate-600 mb-4 line-clamp-3">
                      {post.content}
                    </CardDescription>
                    <div className="flex items-center justify-between text-sm text-slate-500">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{new Date(post.createdDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Stay Updated with Our Latest Posts
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter and never miss the latest insights and updates from our team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}