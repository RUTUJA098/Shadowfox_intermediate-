import { motion } from "framer-motion";
import { useState } from "react";

function Fan() {
  const [selectedPoll, setSelectedPoll] = useState<string>("");
  const [fanMessage, setFanMessage] = useState("");

  const polls = [
    {
      question: "Who should be MI's Player of the Match for the next game?",
      options: ["Rohit Sharma", "Jasprit Bumrah", "Suryakumar Yadav", "Hardik Pandya"],
      votes: [45, 32, 28, 41]
    }
  ];

  const fanMessages = [
    {
      name: "Arjun Patel",
      location: "Mumbai",
      message: "MI forever! Duniya Hila Denge Hum! 💙",
      time: "2 hours ago"
    },
    {
      name: "Priya Sharma",
      location: "Delhi",
      message: "Rohit bhai is the best captain in IPL history! 🏆",
      time: "4 hours ago"
    },
    {
      name: "Rahul Singh",
      location: "Bangalore",
      message: "Bumrah's bowling is pure magic! Can't wait for IPL 2024 🔥",
      time: "6 hours ago"
    },
    {
      name: "Sneha Gupta",
      location: "Pune",
      message: "5 times champions and counting! MI is unstoppable! 💪",
      time: "8 hours ago"
    }
  ];

  const merchandise = [
    {
      name: "Official MI Jersey 2024",
      price: "₹2,499",
      image: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      name: "MI Cap",
      price: "₹899",
      image: "https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      name: "MI Coffee Mug",
      price: "₹499",
      image: "https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      name: "MI Keychain",
      price: "₹199",
      image: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=300"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Fan Zone</h1>
            <p className="text-xl text-blue-100">Connect, engage, and celebrate with fellow MI fans</p>
          </motion.div>
        </div>
      </section>

      {/* Fan Community Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">MI Fan Community</h2>
            <p className="text-gray-600">Join millions of passionate Mumbai Indians supporters</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "15M+", label: "Global Fans", icon: "👥" },
              { number: "2.5M+", label: "Social Media Followers", icon: "📱" },
              { number: "50K+", label: "Season Ticket Holders", icon: "🎫" },
              { number: "100+", label: "Fan Clubs Worldwide", icon: "🌍" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fan Poll */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Fan Poll</h2>
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">{polls[0].question}</h3>
              <div className="space-y-4">
                {polls[0].options.map((option, index) => (
                  <div key={index} className="relative">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="poll"
                        value={option}
                        checked={selectedPoll === option}
                        onChange={(e) => setSelectedPoll(e.target.value)}
                        className="mr-3"
                      />
                      <span className="flex-1">{option}</span>
                      <span className="text-blue-600 font-medium">{polls[0].votes[index]}%</span>
                    </label>
                    <div className="mt-2 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${polls[0].votes[index]}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Vote Now
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Fan Messages */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Fan Messages</h2>
            <p className="text-gray-600">Share your love for Mumbai Indians</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {/* Message Input */}
            <div className="bg-white rounded-lg p-6 shadow-lg mb-8">
              <textarea
                value={fanMessage}
                onChange={(e) => setFanMessage(e.target.value)}
                placeholder="Share your thoughts about Mumbai Indians..."
                className="w-full p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
              />
              <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-gray-500">{fanMessage.length}/280 characters</span>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Post Message
                </button>
              </div>
            </div>

            {/* Fan Messages List */}
            <div className="space-y-4">
              {fanMessages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="bg-white rounded-lg p-6 shadow-lg"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">{message.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-semibold text-gray-800">{message.name}</h4>
                        <span className="text-sm text-gray-500">•</span>
                        <span className="text-sm text-gray-500">{message.location}</span>
                        <span className="text-sm text-gray-500">•</span>
                        <span className="text-sm text-gray-500">{message.time}</span>
                      </div>
                      <p className="text-gray-700">{message.message}</p>
                      <div className="flex items-center space-x-4 mt-3">
                        <button className="text-blue-600 hover:text-blue-800 transition-colors">
                          👍 Like
                        </button>
                        <button className="text-blue-600 hover:text-blue-800 transition-colors">
                          💬 Reply
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Merchandise */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Official Merchandise</h2>
            <p className="text-gray-600">Show your MI pride with official gear</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {merchandise.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-2">{item.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-blue-600">{item.price}</span>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
                      Buy Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Community CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-6">Join the MI Family</h2>
            <p className="text-xl text-blue-100 mb-8">
              Connect with fellow fans, get exclusive updates, and be part of the championship journey
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Join WhatsApp Group
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Follow on Social Media
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Fan;