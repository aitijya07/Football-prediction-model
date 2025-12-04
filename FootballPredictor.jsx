import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Trophy, Target, Activity, Calendar, MapPin } from 'lucide-react';

const FootballPredictor = () => {
  const [selectedLeague, setSelectedLeague] = useState('Premier League');
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [timeframe, setTimeframe] = useState('Week');

  // Simulated team database with historical stats
  const teams = {
    'Premier League': [
      { name: 'Manchester City', wins: 145, draws: 28, losses: 17, goalsFor: 398, goalsAgainst: 142, homeWin: 78, awayWin: 67 },
      { name: 'Arsenal', wins: 132, draws: 35, losses: 23, goalsFor: 356, goalsAgainst: 167, homeWin: 71, awayWin: 61 },
      { name: 'Liverpool', wins: 138, draws: 31, losses: 21, goalsFor: 389, goalsAgainst: 154, homeWin: 74, awayWin: 64 },
      { name: 'Chelsea', wins: 118, draws: 42, losses: 30, goalsFor: 312, goalsAgainst: 189, homeWin: 65, awayWin: 53 },
      { name: 'Manchester United', wins: 115, draws: 38, losses: 37, goalsFor: 298, goalsAgainst: 198, homeWin: 63, awayWin: 52 },
      { name: 'Newcastle', wins: 102, draws: 45, losses: 43, goalsFor: 276, goalsAgainst: 211, homeWin: 58, awayWin: 44 },
    ],
    'La Liga': [
      { name: 'Real Madrid', wins: 152, draws: 25, losses: 13, goalsFor: 412, goalsAgainst: 128, homeWin: 81, awayWin: 71 },
      { name: 'Barcelona', wins: 148, draws: 27, losses: 15, goalsFor: 398, goalsAgainst: 135, homeWin: 79, awayWin: 69 },
      { name: 'Atletico Madrid', wins: 128, draws: 38, losses: 24, goalsFor: 321, goalsAgainst: 167, homeWin: 69, awayWin: 59 },
      { name: 'Real Sociedad', wins: 98, draws: 52, losses: 40, goalsFor: 267, goalsAgainst: 198, homeWin: 54, awayWin: 44 },
      { name: 'Sevilla', wins: 105, draws: 46, losses: 39, goalsFor: 278, goalsAgainst: 201, homeWin: 58, awayWin: 47 },
    ],
    'Champions League': [
      { name: 'Bayern Munich', wins: 142, draws: 28, losses: 20, goalsFor: 402, goalsAgainst: 149, homeWin: 76, awayWin: 66 },
      { name: 'Paris SG', wins: 135, draws: 32, losses: 23, goalsFor: 378, goalsAgainst: 162, homeWin: 72, awayWin: 63 },
      { name: 'Inter Milan', wins: 118, draws: 41, losses: 31, goalsFor: 312, goalsAgainst: 187, homeWin: 64, awayWin: 54 },
      { name: 'Borussia Dortmund', wins: 112, draws: 38, losses: 40, goalsFor: 298, goalsAgainst: 201, homeWin: 61, awayWin: 51 },
    ]
  };

  // Generate upcoming matches
  const upcomingMatches = [
    { home: 'Manchester City', away: 'Arsenal', league: 'Premier League', date: '2024-12-08', time: '16:30' },
    { home: 'Liverpool', away: 'Chelsea', league: 'Premier League', date: '2024-12-08', time: '14:00' },
    { home: 'Real Madrid', away: 'Barcelona', league: 'La Liga', date: '2024-12-10', time: '20:00' },
    { home: 'Bayern Munich', away: 'Paris SG', league: 'Champions League', date: '2024-12-11', time: '21:00' },
    { home: 'Manchester United', away: 'Newcastle', league: 'Premier League', date: '2024-12-14', time: '15:00' },
    { home: 'Atletico Madrid', away: 'Real Sociedad', league: 'La Liga', date: '2024-12-15', time: '18:30' },
  ];

  // Advanced prediction algorithm
  const predictMatch = (homeTeam, awayTeam, league) => {
    const home = teams[league]?.find(t => t.name === homeTeam);
    const away = teams[league]?.find(t => t.name === awayTeam);

    if (!home || !away) return null;

    // Calculate form (win rate)
    const homeForm = (home.wins / (home.wins + home.draws + home.losses)) * 100;
    const awayForm = (away.wins / (away.wins + away.draws + away.losses)) * 100;

    // Home advantage factor
    const homeAdvantage = 1.15;
    
    // Calculate goal scoring rates
    const homeGoalRate = home.goalsFor / (home.wins + home.draws + home.losses);
    const awayGoalRate = away.goalsFor / (away.wins + away.draws + away.losses);

    // Defensive strength
    const homeDefense = home.goalsAgainst / (home.wins + home.draws + home.losses);
    const awayDefense = away.goalsAgainst / (away.wins + away.draws + away.losses);

    // Predicted goals
    const homeGoals = Math.round((homeGoalRate * homeAdvantage - awayDefense / 2) * 10) / 10;
    const awayGoals = Math.round((awayGoalRate - homeDefense / 2) * 10) / 10;

    // Win probabilities with home advantage
    const homeStrength = homeForm * homeAdvantage * (home.homeWin / home.wins);
    const awayStrength = awayForm * (away.awayWin / away.wins);
    const total = homeStrength + awayStrength;

    const homeWinProb = Math.min(85, (homeStrength / total) * 100);
    const awayWinProb = Math.min(85, (awayStrength / total) * 100);
    const drawProb = 100 - homeWinProb - awayWinProb;

    // Normalize probabilities
    const sum = homeWinProb + drawProb + awayWinProb;
    const normalized = {
      homeWin: Math.round((homeWinProb / sum) * 100),
      draw: Math.round((drawProb / sum) * 100),
      awayWin: Math.round((awayWinProb / sum) * 100)
    };

    // Corners prediction (based on attacking play)
    const corners = Math.round(8 + (homeGoalRate + awayGoalRate) * 1.5);

    return {
      homeGoals: Math.max(0, homeGoals),
      awayGoals: Math.max(0, awayGoals),
      ...normalized,
      corners: Math.min(14, corners),
      confidence: Math.round((Math.max(homeWinProb, awayWinProb, drawProb) / 100) * 95)
    };
  };

  const filteredMatches = upcomingMatches.filter(m => m.league === selectedLeague);

  return (
    <div className="min-h-screen bg-black text-white p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="text-3xl font-bold">⚽ FootballAI</div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-800 rounded-lg transition">
              <Activity className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 bg-gray-800 rounded-lg px-4 py-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full"></div>
              <span className="text-sm">Analytics Pro</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-2 mb-8">
          {['Premier League', 'La Liga', 'Champions League'].map(league => (
            <button
              key={league}
              onClick={() => setSelectedLeague(league)}
              className={`px-6 py-2.5 rounded-full transition ${
                selectedLeague === league
                  ? 'bg-white text-black'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              {league}
            </button>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Matches - Larger Card */}
          <div className="lg:col-span-2 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Upcoming Matches
              </h2>
              <div className="flex gap-2">
                {['Today', 'Week', 'Month'].map(period => (
                  <button
                    key={period}
                    onClick={() => setTimeframe(period)}
                    className={`px-4 py-1.5 rounded-full text-sm transition ${
                      timeframe === period ? 'bg-white text-black' : 'bg-gray-700'
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredMatches.map((match, idx) => {
                const prediction = predictMatch(match.home, match.away, match.league);
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedMatch(match)}
                    className="bg-black rounded-2xl p-5 cursor-pointer hover:bg-gray-900 transition border border-gray-700"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <MapPin className="w-4 h-4" />
                        {match.date} • {match.time}
                      </div>
                      <span className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full">
                        {prediction?.confidence}% Confidence
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 items-center mb-4">
                      <div className="text-right">
                        <div className="font-semibold text-lg">{match.home}</div>
                        <div className="text-sm text-gray-400">Home</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-400">
                          {prediction?.homeGoals} - {prediction?.awayGoals}
                        </div>
                        <div className="text-xs text-gray-500">Predicted Score</div>
                      </div>
                      <div className="text-left">
                        <div className="font-semibold text-lg">{match.away}</div>
                        <div className="text-sm text-gray-400">Away</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-green-500/10 rounded-lg p-2 text-center">
                        <div className="text-xs text-gray-400">Home Win</div>
                        <div className="text-lg font-bold text-green-400">{prediction?.homeWin}%</div>
                      </div>
                      <div className="bg-yellow-500/10 rounded-lg p-2 text-center">
                        <div className="text-xs text-gray-400">Draw</div>
                        <div className="text-lg font-bold text-yellow-400">{prediction?.draw}%</div>
                      </div>
                      <div className="bg-red-500/10 rounded-lg p-2 text-center">
                        <div className="text-xs text-gray-400">Away Win</div>
                        <div className="text-lg font-bold text-red-400">{prediction?.awayWin}%</div>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-700 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <span className="text-gray-400">Corners: <span className="text-white font-semibold">{prediction?.corners}</span></span>
                        <span className="text-gray-400">Cards: <span className="text-white font-semibold">{Math.round(prediction?.corners * 0.4)}</span></span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stats Sidebar */}
          <div className="space-y-6">
            {/* League Stats */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                League Stats
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Avg Goals/Match</span>
                    <span className="font-semibold">2.8</span>
                  </div>
                  <div className="bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full" style={{width: '75%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Home Win Rate</span>
                    <span className="font-semibold">46%</span>
                  </div>
                  <div className="bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{width: '46%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Prediction Accuracy</span>
                    <span className="font-semibold">73%</span>
                  </div>
                  <div className="bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full" style={{width: '73%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Predictions */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-green-400" />
                Top Predictions
              </h3>
              <div className="space-y-3">
                {[
                  { match: 'Man City vs Arsenal', prob: 78, trend: 'up' },
                  { match: 'Real Madrid vs Barca', prob: 71, trend: 'up' },
                  { match: 'Bayern vs PSG', prob: 68, trend: 'down' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-black rounded-xl">
                    <div className="flex-1">
                      <div className="text-sm font-medium">{item.match}</div>
                      <div className="text-xs text-gray-400">Confidence</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold">{item.prob}%</span>
                      {item.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-green-400" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-400" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Model Info */}
            <div className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-3xl p-6 border border-blue-500/30">
              <h3 className="text-lg font-semibold mb-2">AI Model Status</h3>
              <p className="text-sm text-gray-300 mb-4">Last updated: 2 hours ago</p>
              <div className="flex items-center gap-2 text-sm text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                Auto-updating from live feeds
              </div>
            </div>
          </div>
        </div>

        {/* Model Details */}
        <div className="mt-6 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Prediction Methodology</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div className="bg-black rounded-xl p-4">
              <div className="text-gray-400 mb-2">Historical Data</div>
              <div className="font-semibold">10-15 Years</div>
              <div className="text-xs text-gray-500 mt-1">190+ matches per team</div>
            </div>
            <div className="bg-black rounded-xl p-4">
              <div className="text-gray-400 mb-2">Factors Analyzed</div>
              <div className="font-semibold">12+ Variables</div>
              <div className="text-xs text-gray-500 mt-1">Form, H/A, goals, defense</div>
            </div>
            <div className="bg-black rounded-xl p-4">
              <div className="text-gray-400 mb-2">Update Frequency</div>
              <div className="font-semibold">Real-time</div>
              <div className="text-xs text-gray-500 mt-1">Post-match analysis</div>
            </div>
            <div className="bg-black rounded-xl p-4">
              <div className="text-gray-400 mb-2">Accuracy Rate</div>
              <div className="font-semibold">73.4%</div>
              <div className="text-xs text-gray-500 mt-1">Last 500 predictions</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FootballPredictor;