import { motion } from "framer-motion";

function News() {
  const featuredNews = {
    title: "Mumbai Indians Announce Squad for IPL 2024",
    excerpt: "The five-time champions have retained their core players while adding exciting new talent to strengthen their squad for the upcoming season.",
    content: "Mumbai Indians have announced their complete squad for IPL 2024, retaining captain Rohit Sharma and star bowler Jasprit Bumrah. The team has made strategic additions to bolster their batting and bowling departments.",
    date: "March 15, 2024",
    author: "MI Media Team",
    image: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Squad News"
  };

  const newsArticles = [
    {
      title: "Rohit Sharma's Leadership Vision for 2024",
      excerpt: "The MI captain shares his strategy and expectations for the upcoming IPL season.",
      date: "March 12, 2024",
      category: "Player Interview",
      image: "https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "Training Camp Begins at Wankhede Stadium",
      excerpt: "Mumbai Indians players gear up with intensive training sessions ahead of IPL 2024.",
      date: "March 10, 2024",
      category: "Training",
      image: "https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "MI Foundation's Community Outreach Program",
      excerpt: "Mumbai Indians continue their social initiatives with new community development projects.",
      date: "March 8, 2024",
      category: "Community",
      image: "https://images.pexels.com/photos/6816869/pexels-photo-6816869.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "Jasprit Bumrah Returns to Full Fitness",
      excerpt: "The star fast bowler is ready to lead MI's bowling attack after successful recovery.",
      date: "March 5, 2024",
      category: "Player Update",
      image: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "New Jersey Design Unveiled",
      excerpt: "Mumbai Indians reveal their stunning new jersey design for the 2024 season.",
      date: "March 3, 2024",
      category: "Merchandise",
      image: "https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "Youth Academy Produces Rising Stars",
      excerpt: "MI's youth development program continues to nurture the next generation of cricketers.",
      date: "March 1, 2024",
      category: "Youth Development",
      image: "https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Latest News</h1>
            <p className="text-xl text-blue-100">Stay updated with all things Mumbai Indians</p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-lg shadow-xl overflow-hidden mb-16"
          >
            <div className="md:flex">
              <div className="md:w-1/2">
                <img 
                  src={featuredNews.image} 
                  alt={featuredNews.title}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8">
                <div className="flex items-center mb-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium mr-3">
                    {featuredNews.category}
                  </span>
                  <span className="text-gray-500 text-sm">{featuredNews.date}</span>
                </div>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">{featuredNews.title}</h2>
                <p className="text-gray-600 mb-6">{featuredNews.content}</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">MI</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{featuredNews.author}</p>
                    <p className="text-sm text-gray-500">Mumbai Indians</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* News Grid */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">More News</h2>
            <p className="text-center text-gray-600">Catch up on all the latest Mumbai Indians updates</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-medium">
                      {article.category}
                    </span>
                    <span className="text-gray-500 text-sm">{article.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{article.title}</h3>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <button className="text-blue-600 font-medium hover:text-blue-800 transition-colors">
                    Read More →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-4">Never Miss an Update</h2>
            <p className="text-xl text-blue-100 mb-8">
              Subscribe to get the latest Mumbai Indians news delivered to your inbox
            </p>
            <div className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default News;