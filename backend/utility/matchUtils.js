import { PlayerModel } from "../models/player.js";
import mongoose from "mongoose";

export const getCurrentInning = (match) => {
  if (!match) return null;

  if (!match.isSuperOver) {
    return match.currentInning === 1 ? match.inning1 : match.inning2;
  } else {
    return match.superOver.currentInning === 1
      ? match.superOver.inning1
      : match.superOver.inning2;
  }
};

//create new innings
export const createInning = (
  battingTeam,
  bowlingTeam,
  batsmanStats,
  bowlerStats,
  totalOvers,
) => {
  return {
    battingTeam: {
      ...battingTeam,
      playing11: battingTeam.playing11.map((player) => ({
        playerId: player.playerId,
        name: player.name,
        ...batsmanStats,
      })),
    },
    bowlingTeam: {
      ...bowlingTeam,
      playing11: bowlingTeam.playing11.map((player) => ({
        playerId: player.playerId,
        name: player.name,
        ...bowlerStats,
      })),
    },
    totalOvers: totalOvers,
  };
};

export const updateInningExtras = (
  currentInning,
  { runs, isWide, isNoball, isBye, isLegBye },
) => {
  const extraRuns = Number(runs) || 0;

  if (isLegBye) {
    currentInning.extras.legByes += extraRuns;
    currentInning.extras.total += extraRuns;
  } else if (isBye) {
    currentInning.extras.byes += extraRuns;
    currentInning.extras.total += extraRuns;
  } else if (isNoball) {
    currentInning.extras.noBalls += 1;
    currentInning.extras.total += 1;
  } else if (isWide) {
    const wideRuns = 1 + extraRuns;

    currentInning.extras.wides += wideRuns;
    currentInning.extras.total += wideRuns;
  }
};

export const updateFallOfWickets = (
  currentInning,
  { isWicket, outMethod, outEnd, strikeBatsman, nonStrikeBatsman },
) => {
  if (!isWicket || outMethod === "retired hurt") return;

  const dismissedBatsman =
    outEnd === "nonStriker" ? nonStrikeBatsman : strikeBatsman;

  const lastBall =
    currentInning.currentOverTimeline[
      currentInning.currentOverTimeline.length - 1
    ];

  if (!dismissedBatsman || !lastBall) return;

  currentInning.fallOfWickets.push({
    wicket: currentInning.wicketsFallen,
    score: currentInning.totalScore,
    playerId: dismissedBatsman.playerId || null,
    playerName: dismissedBatsman.name,
    overs: `${lastBall.overNumber}.${lastBall.ballNumber}`,
  });
};

export const getRunsConcededInCurrentOver = (overTimeline) => {
  return overTimeline.reduce((total, ball) => {
    if (ball.isDeadBall) return total;

    if (ball.isWide || ball.isNoball) {
      return total + 1 + (Number(ball.runs) || 0);
    }

    if (ball.isBye || ball.isLegBye) {
      return total;
    }

    return total + (Number(ball.runs) || 0);
  }, 0);
};




export const shouldShowSummary = (matchDetails, currentInningDetails) => {
  if (!matchDetails || !currentInningDetails) return false;

  // don't show if match completed
  if (matchDetails.matchStatus === "completed") return false;

  // don't show if inning completed
  if (currentInningDetails.currentOvers === currentInningDetails.totalOvers)
    return false;

  const totalOvers = currentInningDetails.totalOvers;
  const currentOvers = currentInningDetails.currentOvers;
  const currentOverBalls = currentInningDetails.currentOverBalls;

  const interval = getSummaryInterval(totalOvers);

  // show only when overs completed is a multiple of interval
  return (
    currentOvers > 0 && currentOverBalls === 0 && currentOvers % interval === 0
  );
};

const getSummaryInterval = (totalOvers) => {
  if (totalOvers <= 6) return Math.floor(totalOvers / 2);
  if (totalOvers <= 12) return 3;
  if (totalOvers <= 20) return 5;
  if (totalOvers <= 50) return 10;
  return 15;
};

export const shouldShowHighlightEvent = (isFour, isSix, isWicket) => {
  if (isFour || isSix || isWicket) {
    return true;
  }
  return false;
};

export const aggregatePlayerStats = (
  match,
  { includeSuperOver = false } = {},
) => {
  const playersMap = new Map();

  const innings = [
    match.inning1,
    match.inning2,
    ...(includeSuperOver
      ? [match.superOver?.inning1, match.superOver?.inning2]
      : []),
  ];

  const getPlayerStats = (player, teamName) => {
    if (!player?.playerId) return null;

    const playerId = player.playerId.toString();

    if (!playersMap.has(playerId)) {
      playersMap.set(playerId, {
        playerId: player.playerId,
        name: player.name || "",
        teamName: teamName || "",
        matchPlayed: true,

        runs: 0,
        balls: 0,
        fours: 0,
        sixes: 0,
        dismissals: 0,

        wickets: 0,
        ballsBowled: 0,
        runsConceded: 0,
        dotBalls: 0,
        maidenOvers: 0,
        catches: 0,
        runOuts: 0,
        stumpings: 0,

        battingInnings: [],
        bowlingInnings: [],
      });
    }

    return playersMap.get(playerId);
  };

  const getTeamPlayers = (team) => [
    ...(team?.playing11 || []),
    ...(team?.substitutes || []),
  ];

  for (const inning of innings) {
    if (!inning) continue;

    const battingPlayers = getTeamPlayers(inning.battingTeam);
    const bowlingPlayers = getTeamPlayers(inning.bowlingTeam);

    const battingTeamName = inning.battingTeam?.name || "";
    const bowlingTeamName = inning.bowlingTeam?.name || "";

    // Register all players
    for (const player of battingPlayers) {
      getPlayerStats(player, battingTeamName);
    }

    for (const player of bowlingPlayers) {
      getPlayerStats(player, bowlingTeamName);
    }

    // 1. Batting contributions
    for (const player of battingPlayers) {
      if (!player?.playerId) continue;

      const stats = getPlayerStats(player, battingTeamName);
      if (!stats) continue;

      const runs = Number(player.runs) || 0;
      const balls = Number(player.ballsFaced ?? player.balls) || 0;
      const fours = Number(player.fours) || 0;
      const sixes = Number(player.sixes) || 0;

      const isOut = player.isOut === true;

      const actuallyBatted = balls > 0 || runs > 0 || isOut;

      if (!actuallyBatted) continue;

      stats.runs += runs;
      stats.balls += balls;
      stats.fours += fours;
      stats.sixes += sixes;
      stats.dismissals += isOut ? 1 : 0;

      stats.battingInnings.push({
        batted: true,
        runs,
        ballsFaced: balls,
        isOut,
      });
    }

    // 2. Bowling and fielding contributions
    for (const player of bowlingPlayers) {
      if (!player?.playerId) continue;

      const stats = getPlayerStats(player, bowlingTeamName);
      if (!stats) continue;

      // Fielding contributions
      const catches = Number(player.catches) || 0;
      const runOuts = Number(player.runOuts) || 0;
      const stumpings = Number(player.stumpings) || 0;

      stats.catches += catches;
      stats.runOuts += runOuts;
      stats.stumpings += stumpings;

      // Bowling contributions
      const overs = Number(player.overs) || 0;
      const ballsInOver = Number(player.ballsBowled) || 0;

      const totalBallsBowled = overs * 6 + ballsInOver;

      const wickets = Number(player.wickets) || 0;
      const runsConceded = Number(player.runsConceded) || 0;
      const dotBalls = Number(player.dotBalls) || 0;
      const maidenOvers = Number(player.maidenOvers) || 0;

      if (totalBallsBowled <= 0) continue;

      stats.wickets += wickets;
      stats.ballsBowled += totalBallsBowled;
      stats.runsConceded += runsConceded;
      stats.dotBalls += dotBalls;
      stats.maidenOvers += maidenOvers;
      stats.bowlingInnings.push({
        wickets,
        runsConceded,
        ballsBowled: totalBallsBowled,
        dotBalls,
        maidenOvers,
      });
    }
  }

  return [...playersMap.values()];
};

export const updatePlayerStats = async (
  playersStats,
  tournamentId = null,
  matchId = null,
) => {
  if (!Array.isArray(playersStats) || playersStats.length === 0) {
    return null;
  }

  if (tournamentId && !mongoose.Types.ObjectId.isValid(tournamentId)) {
    throw new Error("Invalid tournamentId");
  }

  if (matchId && !mongoose.Types.ObjectId.isValid(matchId)) {
    throw new Error("Invalid matchId");
  }

  const tournamentObjectId = tournamentId
    ? new mongoose.Types.ObjectId(tournamentId)
    : null;

  const matchObjectId = matchId ? new mongoose.Types.ObjectId(matchId) : null;

  const toNumber = (value) => {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
  };

  const playersMap = new Map();

  // 1. Aggregate contributions by player.
  for (const p of playersStats) {
    if (!p?.playerId) continue;

    if (!mongoose.Types.ObjectId.isValid(p.playerId)) {
      throw new Error(`Invalid playerId: ${p.playerId}`);
    }

    const playerId = new mongoose.Types.ObjectId(p.playerId);
    const id = playerId.toString();

    if (!playersMap.has(id)) {
      playersMap.set(id, {
        playerId,
        name: p.name || "",
        matchPlayed: false,

        runs: 0,
        ballsFaced: 0,
        fours: 0,
        sixes: 0,
        dismissals: 0,

        wickets: 0,
        ballsBowled: 0,
        runsConceded: 0,
        dotBalls: 0,
        maidenOvers: 0,
        catches: 0,
        runOuts: 0,
        stumpings: 0,
        battingInnings: [],
        bowlingInnings: [],
      });
    }

    const stats = playersMap.get(id);

    stats.name = p.name || stats.name;
    stats.matchPlayed ||= p.matchPlayed === true;

    stats.runs += toNumber(p.runs);
    stats.ballsFaced += toNumber(p.ballsFaced ?? p.balls);
    stats.fours += toNumber(p.fours);
    stats.sixes += toNumber(p.sixes);
    stats.dismissals += toNumber(p.dismissals);

    stats.wickets += toNumber(p.wickets);
    stats.ballsBowled += toNumber(p.ballsBowled);
    stats.runsConceded += toNumber(p.runsConceded);
    stats.dotBalls += toNumber(p.dotBalls);
    stats.maidenOvers += toNumber(p.maidenOvers);
    stats.catches += toNumber(p.catches);
    stats.runOuts += toNumber(p.runOuts);
    stats.stumpings += toNumber(p.stumpings);

    if (Array.isArray(p.battingInnings)) {
      stats.battingInnings.push(...p.battingInnings);
    }

    if (Array.isArray(p.bowlingInnings)) {
      stats.bowlingInnings.push(...p.bowlingInnings);
    }
  }

  const defaultStats = {
    matches: 0,
    inningsBatted: 0,
    runs: 0,
    ballsFaced: 0,
    fours: 0,
    sixes: 0,
    highestRuns: 0,
    battingAverage: null,
    strikeRate: null,
    fifties: 0,
    hundreds: 0,
    dismissals: 0,
    wickets: 0,
    ballsBowled: 0,
    runsConceded: 0,
    dotBalls: 0,
    maidenOvers: 0,
    catches: 0,
    runOuts: 0,
    stumpings: 0,
    inningsBowled: 0,
    bestBowlingWickets: 0,
    bestBowlingRuns: 0,
    threeWicketHauls: 0,
    fiveWicketHauls: 0,
    economy: null,
    bowlingAverage: null,
  };

  // 2. Calculate cumulative stats in JavaScript.
  const calculateUpdatedStats = (oldStats, p) => {
    const old = {};

    for (const [key, defaultValue] of Object.entries(defaultStats)) {
      const value = oldStats?.[key];

      old[key] =
        value === null && defaultValue === null
          ? null
          : Number.isFinite(Number(value)) && value !== null
            ? Number(value)
            : defaultValue;
    }

    const battingInnings = p.battingInnings.filter(
      (inn) => inn?.batted === true,
    );

    const bowlingInnings = p.bowlingInnings.filter(
      (inn) => toNumber(inn?.ballsBowled) > 0,
    );

    const inningsRuns = battingInnings.map((inn) => toNumber(inn.runs));

    const highestRunsThisMatch = inningsRuns.length
      ? Math.max(...inningsRuns)
      : 0;

    const fifties = inningsRuns.filter(
      (runs) => runs >= 50 && runs < 100,
    ).length;

    const hundreds = inningsRuns.filter((runs) => runs >= 100).length;

    let bestWickets = 0;
    let bestRuns = 0;
    let threeWicketHauls = 0;
    let fiveWicketHauls = 0;

    for (const inn of bowlingInnings) {
      const wickets = toNumber(inn.wickets);
      const runsConceded = toNumber(inn.runsConceded);

      if (
        wickets > bestWickets ||
        (wickets === bestWickets &&
          wickets > 0 &&
          (bestWickets === 0 || runsConceded < bestRuns))
      ) {
        bestWickets = wickets;
        bestRuns = runsConceded;
      }

      if (wickets >= 3) threeWicketHauls++;
      if (wickets >= 5) fiveWicketHauls++;
    }

    const totalRuns = old.runs + p.runs;
    const totalBallsFaced = old.ballsFaced + p.ballsFaced;
    const totalDismissals = old.dismissals + p.dismissals;

    const totalWickets = old.wickets + p.wickets;
    const totalBallsBowled = old.ballsBowled + p.ballsBowled;
    const totalRunsConceded = old.runsConceded + p.runsConceded;
    const totalDotBalls = old.dotBalls + p.dotBalls;
    const totalMaidenOvers = old.maidenOvers + p.maidenOvers;
    const newBestIsBetter =
      bestWickets > old.bestBowlingWickets ||
      (bestWickets > 0 &&
        bestWickets === old.bestBowlingWickets &&
        (old.bestBowlingWickets === 0 || bestRuns < old.bestBowlingRuns));

    return {
      matches: old.matches + (p.matchPlayed ? 1 : 0),

      inningsBatted: old.inningsBatted + battingInnings.length,
      runs: totalRuns,
      ballsFaced: totalBallsFaced,
      fours: old.fours + p.fours,
      sixes: old.sixes + p.sixes,

      highestRuns: Math.max(old.highestRuns, highestRunsThisMatch),

      battingAverage: totalDismissals > 0 ? totalRuns / totalDismissals : null,

      strikeRate:
        totalBallsFaced > 0
          ? Number(((totalRuns / totalBallsFaced) * 100).toFixed(2))
          : null,

      fifties: old.fifties + fifties,
      hundreds: old.hundreds + hundreds,
      dismissals: totalDismissals,

      wickets: totalWickets,
      ballsBowled: totalBallsBowled,
      runsConceded: totalRunsConceded,
      dotBalls: totalDotBalls,
      maidenOvers: totalMaidenOvers,
      catches: old.catches + p.catches,
      runOuts: old.runOuts + p.runOuts,
      stumpings: old.stumpings + p.stumpings,
      inningsBowled: old.inningsBowled + bowlingInnings.length,

      bestBowlingWickets: newBestIsBetter
        ? bestWickets
        : old.bestBowlingWickets,

      bestBowlingRuns: newBestIsBetter ? bestRuns : old.bestBowlingRuns,

      threeWicketHauls: old.threeWicketHauls + threeWicketHauls,
      fiveWicketHauls: old.fiveWicketHauls + fiveWicketHauls,

      economy:
        totalBallsBowled > 0
          ? Number(((totalRunsConceded * 6) / totalBallsBowled).toFixed(2))
          : null,

      bowlingAverage:
        totalWickets > 0 ? totalRunsConceded / totalWickets : null,
    };
  };

  // 3. Read existing player documents.
  const playerIds = [...playersMap.values()].map((p) => p.playerId);

  const existingPlayers = await PlayerModel.find({
    playerId: { $in: playerIds },
  }).lean();

  const existingById = new Map(
    existingPlayers.map((player) => [String(player.playerId), player]),
  );

  const operations = [];

  for (const p of playersMap.values()) {
    const existing = existingById.get(String(p.playerId));

    // 4. Prevent duplicate processing when matchId is supplied.
    if (
      matchObjectId &&
      existing?.processedMatchIds?.some(
        (id) => String(id) === String(matchObjectId),
      )
    ) {
      continue;
    }

    const careerStats = calculateUpdatedStats(existing?.careerStats, p);

    const update = {
      $set: {
        name: p.name,
        careerStats,
      },
    };

    if (tournamentObjectId) {
      const tournamentEntries = existing?.tournamentStats || [];

      const existingTournament = tournamentEntries.find(
        (entry) => String(entry.tournamentId) === String(tournamentObjectId),
      );

      const tournamentStats = calculateUpdatedStats(existingTournament, p);

      // Update existing tournament entry or append a new one.
      if (existingTournament) {
        update.$set["tournamentStats.$[t]"] = {
          ...existingTournament,
          ...tournamentStats,
        };
      } else {
        update.$push = {
          tournamentStats: {
            tournamentId: tournamentObjectId,
            ...defaultStats,
            ...tournamentStats,
          },
        };
      }
    }

    if (matchObjectId) {
      update.$addToSet = {
        processedMatchIds: matchObjectId,
      };
    }

    operations.push({
      updateOne: {
        filter: { playerId: p.playerId },
        update,
        ...(update.$set?.["tournamentStats.$[t]"]
          ? {
              arrayFilters: [
                {
                  "t.tournamentId": tournamentObjectId,
                },
              ],
            }
          : {}),
        upsert: true,
      },
    });
  }

  if (operations.length === 0) {
    return null;
  }

  return PlayerModel.bulkWrite(operations, {
    ordered: true,
  });
};

export const calculateManOfTheMatch = (
  playersStats = [],
  winningTeamPlayerIds = [],
) => {
  const MOTM_CONFIG = {
    minimumBallsForStrikeRate: 1,
    minimumBallsForEconomy: 6,

    impactThresholds: {
      batting: 20,
      bowling: 20,
      fielding: 10,
    },

    points: {
      run: 1,
      four: 1,
      six: 2,
      wicket: 20,
      maidenOver: 10,
      dotBall: 1,
      catch: 10,
      runOut: 12,
      stumping: 12,
    },
  };

  const toNumber = (value) => {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
  };

  const winningPlayerIds = new Set(
    winningTeamPlayerIds.map((id) => String(id)),
  );

  // Strike Rate Bonus / Penalty
  const getStrikeRatePoints = (strikeRate) => {
    if (strikeRate === null) return 0;

    if (strikeRate < 50) return -1;
    if (strikeRate <= 125) return 0;
    if (strikeRate <= 150) return 2;
    if (strikeRate <= 175) return 3;
    if (strikeRate <= 200) return 4;

    return 5;
  };

  // Economy Bonus / Penalty
  const getEconomyPoints = (economy) => {
    if (economy === null) return 0;

    if (economy < 4) return 5;
    if (economy < 5) return 4;
    if (economy < 6) return 2;
    if (economy < 8) return 0;
    if (economy < 10) return -1;
    if (economy < 12) return -2;

    return -3;
  };

  const candidates = playersStats
    .map((player) => {
      const runs = toNumber(player.runs);
      const ballsFaced = toNumber(player.ballsFaced ?? player.balls);
      const fours = toNumber(player.fours);
      const sixes = toNumber(player.sixes);

      const wickets = toNumber(player.wickets);
      const ballsBowled = toNumber(player.ballsBowled);
      const runsConceded = toNumber(player.runsConceded);
      const dotBalls = toNumber(player.dotBalls);

      const maidenOvers = toNumber(player.maidenOvers);

      const catches = toNumber(player.catches);
      const runOuts = toNumber(player.runOuts);
      const stumpings = toNumber(player.stumpings);

      // Batting calculations
      const strikeRate =
        ballsFaced > 0 ? Number(((runs / ballsFaced) * 100).toFixed(2)) : null;

      const strikeRatePoints =
        ballsFaced >= MOTM_CONFIG.minimumBallsForStrikeRate
          ? getStrikeRatePoints(strikeRate)
          : 0;

      const battingPoints =
        runs * MOTM_CONFIG.points.run +
        fours * MOTM_CONFIG.points.four +
        sixes * MOTM_CONFIG.points.six +
        strikeRatePoints;

      // Bowling calculations
      const economy =
        ballsBowled > 0
          ? Number(((runsConceded * 6) / ballsBowled).toFixed(2))
          : null;

      const economyPoints =
        ballsBowled >= MOTM_CONFIG.minimumBallsForEconomy
          ? getEconomyPoints(economy)
          : 0;

      // Dot ball points
      const dotBallPoints = dotBalls * MOTM_CONFIG.points.dotBall;

      const bowlingPoints =
        wickets * MOTM_CONFIG.points.wicket +
        maidenOvers * MOTM_CONFIG.points.maidenOver +
        economyPoints +
        dotBallPoints;

      // Fielding calculations
      const fieldingPoints =
        catches * MOTM_CONFIG.points.catch +
        runOuts * MOTM_CONFIG.points.runOut +
        stumpings * MOTM_CONFIG.points.stumping;

      // Check actual participation
      const hasBatting = runs > 0 || ballsFaced > 0;

      const hasBowling =
        wickets > 0 || ballsBowled > 0 || maidenOvers > 0 || dotBalls > 0;

      const hasFielding = catches > 0 || runOuts > 0 || stumpings > 0;

      if (!hasBatting && !hasBowling && !hasFielding) {
        return null;
      }

      // Determine impactful categories
      const impactfulCategories = [];

      if (hasBatting && battingPoints >= MOTM_CONFIG.impactThresholds.batting) {
        impactfulCategories.push("batting");
      }

      if (hasBowling && bowlingPoints >= MOTM_CONFIG.impactThresholds.bowling) {
        impactfulCategories.push("bowling");
      }

      if (
        hasFielding &&
        fieldingPoints >= MOTM_CONFIG.impactThresholds.fielding
      ) {
        impactfulCategories.push("fielding");
      }

      // Fallback: highest-scoring participated category
      if (impactfulCategories.length === 0) {
        const availableCategories = [];

        if (hasBatting) {
          availableCategories.push({
            category: "batting",
            points: battingPoints,
          });
        }

        if (hasBowling) {
          availableCategories.push({
            category: "bowling",
            points: bowlingPoints,
          });
        }

        if (hasFielding) {
          availableCategories.push({
            category: "fielding",
            points: fieldingPoints,
          });
        }

        availableCategories.sort((a, b) => b.points - a.points);

        impactfulCategories.push(availableCategories[0].category);
      }

      // Overall points are used only for ranking
      const totalPoints = battingPoints + bowlingPoints + fieldingPoints;

      const fieldingDismissals = catches + runOuts + stumpings;

      return {
        playerId: player.playerId,
        playerName: player.name,
        teamName: player.teamName,

        totalPoints,
        awardedFor: impactfulCategories,

        isWinningTeamPlayer: winningPlayerIds.has(String(player.playerId)),

        fieldingDismissals,

        performance: {
          runs,
          ballsFaced,
          fours,
          sixes,
          strikeRate,
          wickets,
          ballsBowled,
          runsConceded,
          maidenOvers,
          dotBalls,
          economy,
          catches,
          runOuts,
          stumpings,
        },
      };
    })
    .filter(Boolean);

  if (candidates.length === 0) return null;

  // Rank all players
  candidates.sort((a, b) => {
    if (b.totalPoints !== a.totalPoints) {
      return b.totalPoints - a.totalPoints;
    }

    if (b.performance.wickets !== a.performance.wickets) {
      return b.performance.wickets - a.performance.wickets;
    }

    if (b.performance.runs !== a.performance.runs) {
      return b.performance.runs - a.performance.runs;
    }

    if (b.fieldingDismissals !== a.fieldingDismissals) {
      return b.fieldingDismissals - a.fieldingDismissals;
    }

    const economyA = a.performance.economy ?? Infinity;
    const economyB = b.performance.economy ?? Infinity;

    return economyA - economyB;
  });

  // Consider overall top 5
  const topFive = candidates.slice(0, 5);

  // Prefer the highest-ranked winning-team player
  const winningTeamPlayer = topFive.find(
    (player) => player.isWinningTeamPlayer,
  );

  const winner = winningTeamPlayer || topFive[0];

  // Return only the data required by MatchModel
  return {
    playerId: winner.playerId,
    playerName: winner.playerName,
    teamName: winner.teamName,
    awardedFor: winner.awardedFor,
    performance: winner.performance,
  };
};



