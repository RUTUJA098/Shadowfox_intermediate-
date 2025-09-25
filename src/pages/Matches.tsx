import { motion } from "framer-motion";

function Matches() {
  const upcomingMatches = [
    {
      date: "March 24, 2024",
      time: "7:30 PM IST",
      opponent: "Chennai Super Kings",
      venue: "Wankhede Stadium, Mumbai",
      matchType: "League Match",
      status: "upcoming"
    },
    {
      date: "March 29, 2024",
      time: "3:30 PM IST",
      opponent: "Royal Challengers Bangalore",
      venue: "M. Chinnaswamy Stadium, Bangalore",
      matchType: "League Match",
      status: "upcoming"
    },
    {
      date: "April 2, 2024",
      time: "7:30 PM IST",
      opponent: "Kolkata Knight Riders",
      venue: "Wankhede Stadium, Mumbai",
      matchType: "League Match",
      status: "upcoming"
    }
  ];

  const recentMatches = [
    {
      date: "March 20, 2024",
      opponent: "Delhi Capitals",
      venue: "Arun Jaitley Stadium, Delhi",
      result: "Won by 6 wickets",
      score: "MI: 185/4 (19.2 overs) vs DC: 181/7 (20 overs)",
      status: "won"
    },
    {
      date: "March 15, 2024",
      opponent: "Punjab Kings",
      venue: "Wankhede Stadium, Mumbai",
      result: "Lost by 4 runs",
      score: "MI: 178/8 (20 overs) vs PBKS: 182/5 (20 overs)",
      status: "lost"
    },
    {
      date: "March 10, 2024",
      opponent: "Rajasthan Royals",
      venue: "Sawai Mansingh Stadium, Jaipur",
      result: "Won by 8 wickets",
      score: "MI: 156/2 (18.4 overs) vs RR: 152/9 (20 overs)",
      status: "won"
    }
  ];

  const teamLogos = {
    "Chennai Super Kings": "🦁",
    "Royal Challengers Bangalore": "👑",
    "Kolkata Knight Riders": "⚔️",
    "Delhi Capitals": "🏛️",
    "Punjab Kings": "👑",
    "Rajasthan Royals": "👑"
  };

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
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Match Center</h1>
            <p className="text-xl text-blue-100">Follow Mumbai Indians' journey in IPL 2024</p>
          </motion.div>
        </div>
      </section>

      {/* Next Match Highlight */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Next Match</h2>
            <p className="text-gray-600">Don't miss the action!</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8 shadow-xl"
            >
              <div className="text-center mb-8">
                <div className="flex items-center justify-center space-x-8 mb-6">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-3">
                      <span className="text-blue-600 font-bold text-2xl">MI</span>
                    </div>
                    <h3 className="text-xl font-bold">Mumbai Indians</h3>
                  </div>
                  <div className="text-4xl font-bold">VS</div>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-3">
                      <span className="text-4xl">{teamLogos[upcomingMatches[0].opponent]}</span>
                    </div>
                    <h3 className="text-xl font-bold">{upcomingMatches[0].opponent}</h3>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-sm text-blue-100 mb-1">Date</div>
                    <div className="font-semibold">{upcomingMatches[0].date}</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-sm text-blue-100 mb-1">Time</div>
                    <div className="font-semibold">{upcomingMatches[0].time}</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-sm text-blue-100 mb-1">Venue</div>
                    <div className="font-semibold">{upcomingMatches[0].venue}</div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                  Buy Tickets
                </button>
                <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                  Set Reminder
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Upcoming Matches */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Upcoming Fixtures</h2>
            <p className="text-gray-600">Mark your calendars for these exciting matches</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingMatches.map((match, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                    {match.matchType}
                  </span>
                  <span className="text-gray-500 text-sm">{match.date}</span>
                </div>
                
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-2">
                      <span className="text-white font-bold">MI</span>
                    </div>
                    <span className="text-sm font-medium">MI</span>
                  </div>
                  <div className="text-xl font-bold text-gray-400">VS</div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-2">
                      <span className="text-2xl">{teamLogos[match.opponent]}</span>
                    </div>
                    <span className="text-sm font-medium">{match.opponent.split(' ').map(word => word.charAt(0)).join('')}</span>
                  </div>
                </div>
                
                <div className="text-center">
                  <p className="text-gray-600 text-sm mb-2">{match.time}</p>
                  <p className="text-gray-800 font-medium">{match.venue}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Results */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Recent Results</h2>
            <p className="text-gray-600">How Mumbai Indians have performed lately</p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {recentMatches.map((match, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="bg-white rounded-lg shadow-lg p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex items-center space-x-4 mb-4 md:mb-0">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">MI</span>
                      </div>
                      <span className="font-medium">vs</span>
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-xl">{teamLogos[match.opponent]}</span>
                      </div>
                      <span className="font-medium">{match.opponent}</span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-2 ${
                      match.status === 'won' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {match.result}
                    </div>
                    <p className="text-gray-500 text-sm">{match.date}</p>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-gray-600 text-sm mb-1">{match.score}</p>
                  <p className="text-gray-500 text-sm">{match.venue}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Season Progress */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Season Progress</h2>
            <p className="text-gray-600">IPL 2024 journey so far</p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">8</div>
                  <div className="text-gray-600">Matches Played</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600 mb-2">5</div>
                  <div className="text-gray-600">Won</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-red-600 mb-2">3</div>
                  <div className="text-gray-600">Lost</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">10</div>
                  <div className="text-gray-600">Points</div>
                </div>
              </div>
              
              <div className="mt-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Points Table Position</span>
                  <span className="font-bold text-blue-600">4th</span>
                </div>
                <div className="bg-gray-200 rounded-full h-3">
                  <div className="bg-blue-600 h-3 rounded-full" style={{ width: '62.5%' }}></div>
                </div>
                <p className="text-sm text-gray-500 mt-2">62.5% win rate this season</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Matches;