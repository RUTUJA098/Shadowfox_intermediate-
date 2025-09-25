import { motion } from "framer-motion";

function Home() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Mumbai Indians
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Duniya Hila Denge Hum! 🏆
            </p>
            <div className="flex justify-center space-x-4 mb-8">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
                <span className="text-2xl font-bold">5x</span>
                <p className="text-sm">IPL Champions</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
                <span className="text-2xl font-bold">2013</span>
                <p className="text-sm">Founded</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
                <span className="text-2xl font-bold">Wankhede</span>
                <p className="text-sm">Home Ground</p>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-blue-50 to-transparent"></div>
      </section>

      {/* Latest News Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Latest Updates</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "MI Announces Squad for IPL 2024",
                  excerpt: "Mumbai Indians reveal their complete squad with exciting new additions and retained stars.",
                  date: "March 15, 2024",
                  image: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=400"
                },
                {
                  title: "Rohit Sharma Ready to Lead",
                  excerpt: "Captain Rohit Sharma shares his vision for the upcoming IPL season.",
                  date: "March 12, 2024",
                  image: "https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg?auto=compress&cs=tinysrgb&w=400"
                },
                {
                  title: "Training Camp Begins",
                  excerpt: "Mumbai Indians players gear up with intensive training sessions at Wankhede Stadium.",
                  date: "March 10, 2024",
                  image: "https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=400"
                }
              ].map((news, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <img src={news.image} alt={news.title} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <p className="text-blue-600 text-sm font-medium mb-2">{news.date}</p>
                    <h3 className="text-xl font-bold mb-3 text-gray-800">{news.title}</h3>
                    <p className="text-gray-600 mb-4">{news.excerpt}</p>
                    <a href="/news" className="text-blue-600 font-medium hover:text-blue-800 transition-colors">
                      Read More →
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Stats Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Team Achievements</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { stat: "5", label: "IPL Titles", years: "2013, 2015, 2017, 2019, 2020" },
                { stat: "213", label: "Matches Played", years: "Since 2008" },
                { stat: "120", label: "Matches Won", years: "56.3% Win Rate" },
                { stat: "1", label: "Champions League T20", years: "2011" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="text-center bg-white rounded-lg p-6 shadow-lg"
                >
                  <div className="text-4xl font-bold text-blue-600 mb-2">{item.stat}</div>
                  <div className="text-lg font-semibold text-gray-800 mb-1">{item.label}</div>
                  <div className="text-sm text-gray-600">{item.years}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-6">Join the MI Family</h2>
            <p className="text-xl mb-8 text-blue-100">
              Be part of the most successful IPL franchise and experience the thrill of cricket
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/fan"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Join Fan Community
              </a>
              <a
                href="/matches"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                View Fixtures
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;