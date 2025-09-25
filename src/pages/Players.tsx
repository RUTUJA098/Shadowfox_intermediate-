import { motion } from "framer-motion";

function Players() {
  const players = [
    {
      name: "Rohit Sharma",
      role: "Captain & Batsman",
      country: "India",
      image: "https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg?auto=compress&cs=tinysrgb&w=300",
      stats: { matches: 243, runs: 6628, average: 31.17 }
    },
    {
      name: "Jasprit Bumrah",
      role: "Fast Bowler",
      country: "India",
      image: "https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=300",
      stats: { matches: 133, wickets: 165, economy: 7.55 }
    },
    {
      name: "Suryakumar Yadav",
      role: "Batsman",
      country: "India",
      image: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=300",
      stats: { matches: 142, runs: 3389, average: 28.24 }
    },
    {
      name: "Ishan Kishan",
      role: "Wicket-keeper Batsman",
      country: "India",
      image: "https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=300",
      stats: { matches: 105, runs: 2644, average: 28.21 }
    },
    {
      name: "Hardik Pandya",
      role: "All-rounder",
      country: "India",
      image: "https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg?auto=compress&cs=tinysrgb&w=300",
      stats: { matches: 104, runs: 1476, wickets: 42 }
    },
    {
      name: "Trent Boult",
      role: "Fast Bowler",
      country: "New Zealand",
      image: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=300",
      stats: { matches: 62, wickets: 76, economy: 8.16 }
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
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Our Squad</h1>
            <p className="text-xl text-blue-100">Meet the champions who make Mumbai Indians unstoppable</p>
          </motion.div>
        </div>
      </section>

      {/* Players Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {players.map((player, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative">
                  <img 
                    src={player.image} 
                    alt={player.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {player.country}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{player.name}</h3>
                  <p className="text-blue-600 font-medium mb-4">{player.role}</p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-700 mb-3">Career Stats</h4>
                    {player.stats.matches && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Matches:</span>
                        <span className="font-medium">{player.stats.matches}</span>
                      </div>
                    )}
                    {player.stats.runs && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Runs:</span>
                        <span className="font-medium">{player.stats.runs}</span>
                      </div>
                    )}
                    {player.stats.wickets && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Wickets:</span>
                        <span className="font-medium">{player.stats.wickets}</span>
                      </div>
                    )}
                    {player.stats.average && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Average:</span>
                        <span className="font-medium">{player.stats.average}</span>
                      </div>
                    )}
                    {player.stats.economy && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Economy:</span>
                        <span className="font-medium">{player.stats.economy}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Composition */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Squad Composition</h2>
            <p className="text-gray-600">A perfect blend of experience and youth</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { category: "Batsmen", count: 8, color: "bg-blue-500" },
              { category: "Bowlers", count: 7, color: "bg-green-500" },
              { category: "All-rounders", count: 4, color: "bg-purple-500" },
              { category: "Wicket-keepers", count: 3, color: "bg-orange-500" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 text-center shadow-lg"
              >
                <div className={`w-16 h-16 ${item.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-2xl font-bold text-white">{item.count}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{item.category}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Players;