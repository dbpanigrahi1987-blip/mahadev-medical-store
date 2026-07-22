'use client'

import { motion } from 'framer-motion'

const BlogPage = () => {
  const posts = [
    {
      id: 1,
      title: 'Understanding Diabetes: A Complete Guide',
      excerpt: 'Learn about diabetes types, symptoms, and management strategies',
      category: 'Diabetes',
      date: '2025-07-20',
      image: '🩺',
    },
    {
      id: 2,
      title: 'Baby Care: Essential Tips for New Parents',
      excerpt: 'Everything you need to know about caring for your newborn',
      category: 'Baby Care',
      date: '2025-07-18',
      image: '👶',
    },
    {
      id: 3,
      title: 'Summer Health: Staying Healthy in Heat',
      excerpt: 'Tips to maintain good health during summer season',
      category: 'Seasonal Health',
      date: '2025-07-15',
      image: '☀️',
    },
    {
      id: 4,
      title: 'Beauty Tips: Natural Skincare Routine',
      excerpt: 'Achieve healthy skin with these natural remedies',
      category: 'Beauty',
      date: '2025-07-12',
      image: '✨',
    },
    {
      id: 5,
      title: 'Medicine Safety: Do\'s and Don\'ts',
      excerpt: 'Important guidelines for safe medicine consumption',
      category: 'Medicine Safety',
      date: '2025-07-10',
      image: '💊',
    },
    {
      id: 6,
      title: 'Vitamin Deficiency: Signs and Solutions',
      excerpt: 'Recognize symptoms and learn about vitamin supplementation',
      category: 'Health Tips',
      date: '2025-07-08',
      image: '🥗',
    },
  ]

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">Health Blog</h1>
          <p className="text-xl text-neutral-600">Tips, guides, and insights for better health</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden hover:shadow-lg transition-all cursor-pointer"
            >
              <div className="w-full h-40 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center text-5xl">
                {post.image}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-neutral-500">{post.date}</span>
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-neutral-600 text-sm line-clamp-2">{post.excerpt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default BlogPage