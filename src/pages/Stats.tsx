import { motion } from "framer-motion";

function Stats() {
  const overallStats = [
    { label: "IPL Titles", value: "5", description: "2013, 2015, 2017, 2019, 2020" },
    { label: "Matches Played", value: "213", description: "Since IPL 2008" },
    { label: "Matches Won", value: "120", description: "56.3% Win Rate" },
    { label: "Finals Reached", value: "6", description: "Most by any team" }
  ];

  const seasonStats = [
    { season: "2023", position: "10th", matches: 14, won: 4, lost: 10, points: 8 },
    { season: "2022", position: "10th", matches: 14, won: 4, lost: 10, points: 8 },
    { season: "2021", position: "5th", matches: 14, won: 7, lost: 7, points: 14 },
    { season: "2020", position: "1st", matches: 16, won: 11, lost: 5, points: 22 },
    { season: "2019", position: "1st", matches: 16, won: 11, lost: 5, points: 22 },
    { season: "2018", position: "5th", matches: 14, won: 6, lost: 8, points: 12 }
  ];

  const playerRecords = [
    { category: "Most Runs", player: "Rohit Sharma", value: "6,628", matches: "243" },
    { category: "Most Wickets", player: "Jasprit Bumrah", value: "165", matches: "133" },
    { category: "Highest Score", player: "Lendl Simmons", value: "96*", match: "vs KKR 2014" },
    { category: "Best Bowling", player: "Alzarri Joseph", value: "6/12", match: "vs SRH 2019" }
  ];

  const teamRecords = [
    { record: "Highest Team Total", value: "235/9", opponent: "vs KKR", year: "2014" },
    { record: "Lowest Team Total", value: "87", opponent: "vs RCB", year: "2008" },
    { record: "Biggest Victory (Runs)", value: "87 runs", opponent: "vs DD", year: "2017" },
    { record: "Biggest Victory (Balls)", value: "47 balls", opponent: "vs KKR", year: "2014" }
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
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Team Statistics</h1>
            <p className="text-xl text-blue-100">Numbers that tell our championship story</p>
          </motion.div>
        </div>
      </section>

      {/* Overall Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Overall Performance</h2>
            <p className="text-gray-600">Mumbai Indians' journey in the IPL</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {overallStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-lg p-8 text-center shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl font-bold text-blue-600 mb-3">{stat.value}</div>
                <div className="text-xl font-semibold text-gray-800 mb-2">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Season-wise Performance */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Season-wise Performance</h2>
            <p className="text-gray-600">Recent IPL seasons breakdown</p>
          </motion.div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">Season</th>
                    <th className="px-6 py-4 text-center">Position</th>
                    <th className="px-6 py-4 text-center">Matches</th>
                    <th className="px-6 py-4 text-center">Won</th>
                    <th className="px-6 py-4 text-center">Lost</th>
                    <th className="px-6 py-4 text-center">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {seasonStats.map((season, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                      className={`border-b hover:bg-gray-50 ${season.position === "1st" ? "bg-yellow-50" : ""}`}
                    >
                      <td className="px-6 py-4 font-semibold">IPL {season.season}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          season.position === "1st" 
                            ? "bg-yellow-100 text-yellow-800" 
                            : season.position === "5th"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}>
                          {season.position}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">{season.matches}</td>
                      <td className="px-6 py-4 text-center text-green-600 font-medium">{season.won}</td>
                      <td className="px-6 py-4 text-center text-red-600 font-medium">{season.lost}</td>
                      <td className="px-6 py-4 text-center font-semibold">{season.points}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Player Records */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Player Records</h2>
            <p className="text-gray-600">Individual achievements in MI colors</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {playerRecords.map((record, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">{record.category}</h3>
                    <p className="text-2xl font-bold text-blue-600 mb-1">{record.value}</p>
                    <p className="text-gray-600">{record.player}</p>
                    <p className="text-sm text-gray-500">{record.matches || record.match}</p>
                  </div>
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🏏</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Records */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Team Records</h2>
            <p className="text-gray-600">Memorable team achievements</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamRecords.map((record, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                className="bg-white rounded-lg p-6 shadow-lg"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-3">{record.record}</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-blue-600 mb-1">{record.value}</p>
                    <p className="text-gray-600">{record.opponent}</p>
                    <p className="text-sm text-gray-500">{record.year}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">MI</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Championship Timeline */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-8">Championship Timeline</h2>
            <div className="flex flex-wrap justify-center gap-8">
              {["2013", "2015", "2017", "2019", "2020"].map((year, index) => (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                  className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-4 text-center"
                >
                  <div className="text-2xl font-bold mb-1">🏆</div>
                  <div className="text-xl font-bold">{year}</div>
                  <div className="text-sm text-blue-100">IPL Champions</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Stats;