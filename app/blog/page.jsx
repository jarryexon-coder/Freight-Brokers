import Link from 'next/link'

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: 'What is Freight Brokerage? A Beginner\'s Guide',
      excerpt: 'Understanding the role of a freight broker and how they help move goods across the country.',
      image: '📦',
      category: 'Beginner',
      date: '2024-12-20',
      author: 'Surehaul Team',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: '5 Tips for Getting Started as a Freight Broker',
      excerpt: 'Essential advice for anyone looking to start a successful career in freight brokerage.',
      image: '🚛',
      category: 'Career',
      date: '2024-12-15',
      author: 'Surehaul Team',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'Understanding Freight Rates: A Complete Guide',
      excerpt: 'Learn how freight rates are calculated and what factors affect pricing.',
      image: '💰',
      category: 'Pricing',
      date: '2024-12-10',
      author: 'Surehaul Team',
      readTime: '8 min read'
    },
    {
      id: 4,
      title: 'FTL vs. LTL: Which Shipping Method is Right for You?',
      excerpt: 'Compare Full Truckload and Less Than Truckload shipping to find the best fit for your freight.',
      image: '📊',
      category: 'Shipping',
      date: '2024-12-05',
      author: 'Surehaul Team',
      readTime: '6 min read'
    },
    {
      id: 5,
      title: 'The Future of Freight: Technology Trends in Logistics',
      excerpt: 'Explore how technology is transforming the freight industry and what it means for brokers.',
      image: '💻',
      category: 'Technology',
      date: '2024-11-28',
      author: 'Surehaul Team',
      readTime: '9 min read'
    },
    {
      id: 6,
      title: 'Common Mistakes New Freight Brokers Make (And How to Avoid Them)',
      excerpt: 'Learn from the experiences of others and set yourself up for success in freight brokerage.',
      image: '⚠️',
      category: 'Career',
      date: '2024-11-20',
      author: 'Surehaul Team',
      readTime: '7 min read'
    }
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">Surehaul Freight Blog</h1>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Insights, guides, and news from the freight brokerage industry
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">
            All Posts
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition">
            Beginner
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition">
            Career
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition">
            Pricing
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition">
            Technology
          </button>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="p-6">
                <div className="text-5xl mb-4">{post.image}</div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-500">{post.readTime}</span>
                </div>
                <h2 className="text-xl font-bold mb-2 hover:text-blue-600 transition">
                  <Link href={`/blog/${post.id}`}>
                    {post.title}
                  </Link>
                </h2>
                <p className="text-gray-600 mb-3">{post.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{post.author}</span>
                  <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <h2 className="text-2xl font-semibold mb-4">Subscribe to Our Blog</h2>
          <p className="text-gray-600 mb-6">
            Get the latest tips and insights delivered to your inbox
          </p>
          <a
            href="/contact"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition inline-block"
          >
            Subscribe Now
          </a>
        </div>
      </div>
    </div>
  )
}
