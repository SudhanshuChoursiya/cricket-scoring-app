import { ellipsize, formatTeamName } from "./textUtils.js";
import { getCurrentInning } from "./matchUtils.js";
export const getOvers = (balls = 0) => {
  return `${Math.floor(balls / 6)}.${balls % 6}`;
};

export const getStrikeRate = (runs = 0, balls = 0) => {
  return balls > 0 ? ((runs / balls) * 100).toFixed(2) : "0.00";
};

export const getEconomy = (runs = 0, balls = 0) => {
  return balls > 0 ? ((runs / balls) * 6).toFixed(2) : "0.00";
};

export const getBattingPlayers = (inning) => {
  const players = inning?.battingTeam?.playing11 || [];

  return players.filter(
    (player) =>
      player.runs > 0 ||
      player.balls > 0 ||
      player.isOut ||
      player.outMethod ||
      inning?.currentBatsmen?.some(
        (batsman) => batsman.playerId === player.playerId,
      ),
  );
};

export const getManOfTheMatchPerformance = (matchDetails) => {
  const motm = matchDetails?.manOfTheMatch;

  if (!motm?.playerName) return null;

  const allInnings = [
    matchDetails.inning1,
    matchDetails.inning2,
    matchDetails.superOver?.inning1,
    matchDetails.superOver?.inning2,
  ].filter(Boolean);

  const performance = {
    runs: 0,
    balls: 0,
    fours: 0,
    sixes: 0,
    wickets: 0,
    ballsBowled: 0,
    runsConceded: 0,
    batted: false,
    bowled: false,
  };

  allInnings.forEach((inning) => {
    const battingPlayer = inning?.battingTeam?.playing11?.find(
      (player) => player.name === motm.playerName,
    );

    if (battingPlayer) {
      performance.runs += Number(battingPlayer.runs) || 0;
      performance.balls += Number(battingPlayer.balls) || 0;
      performance.fours += Number(battingPlayer.fours) || 0;
      performance.sixes += Number(battingPlayer.sixes) || 0;

      if (
        (Number(battingPlayer.balls) || 0) > 0 ||
        (Number(battingPlayer.runs) || 0) > 0
      ) {
        performance.batted = true;
      }
    }

    const bowlingPlayer = inning?.bowlingTeam?.playing11?.find(
      (player) => player.name === motm.playerName,
    );

    if (bowlingPlayer) {
      performance.wickets += Number(bowlingPlayer.wickets) || 0;
      performance.ballsBowled += Number(bowlingPlayer.ballsBowled) || 0;
      performance.runsConceded += Number(bowlingPlayer.runsConceded) || 0;

      if (
        (Number(bowlingPlayer.ballsBowled) || 0) > 0 ||
        (Number(bowlingPlayer.wickets) || 0) > 0
      ) {
        performance.bowled = true;
      }
    }
  });

  return {
    ...performance,
    strikeRate:
      performance.balls > 0
        ? ((performance.runs / performance.balls) * 100).toFixed(2)
        : "0.00",
    economy:
      performance.ballsBowled > 0
        ? ((performance.runsConceded / performance.ballsBowled) * 6).toFixed(2)
        : "0.00",
    bowlingOvers: getOvers(performance.ballsBowled),
  };
};

export const getBowlingPlayers = (inning) => {
  const players = inning?.bowlingTeam?.playing11 || [];

  return players.filter(
    (player) =>
      player.ballsBowled > 0 ||
      player.wickets > 0 ||
      player.runsConceded > 0 ||
      player.maidenOvers > 0 ||
      inning.currentBowler.playerId === player.playerId,
  );
};

export const getExtras = (inning) => {
  return (
    inning?.extras || {
      wides: 0,
      noBalls: 0,
      byes: 0,
      legByes: 0,
      total: 0,
    }
  );
};

export const getFallOfWickets = (inning) => {
  return inning?.fallOfWickets || [];
};

export const getDismissalText = (player) => {
  if (!player.isOut) return "not out";

  if (player.outMethod === "bowled")
    return `b ${ellipsize(player.dismissBy, 15) || "Bowler"}`;

  if (player.outMethod === "caught")
    return `c ${ellipsize(player.caughtBy, 15) || "Fielder"} b ${ellipsize(player.dismissBy, 15) || "Bowler"}`;

  if (player.outMethod === "run out")
    return `run out (${ellipsize(player.runOutBy, 15) || "Fielder"})`;

  if (player.outMethod === "lbw")
    return `lbw b ${ellipsize(player.dismissBy, 15) || "Bowler"}`;

  if (player.outMethod === "stumped")
    return `st ${ellipsize(player.dismissBy, 15) || "Keeper"} b ${ellipsize(player.dismissBy, 15) || "Bowler"}`;

  if (player.outMethod === "hit wicket")
    return `hit wicket b ${ellipsize(player.dismissBy, 15) || "Bowler"}`;

  if (player.outMethod === "retired hurt") return "retired hurt";

  return player.outMethod || "out";
};

export const getMatchStatus = (matchDetails) => {
  if (!matchDetails) return "";

  const {
    matchStatus,
    toss,
    isSecondInningStarted,
    isSuperOver,
    isSuperOverInProgress,
    superOver,
    targetScore,
  } = matchDetails;

  // Toss pending
  if (matchStatus === "no toss") {
    return "Toss will commence shortly";
  }

  // Normal match innings break
  if (matchStatus === "inning break" && !isSuperOver) {
    return "Innings Break";
  }

  // Super Over innings break
  if (matchStatus === "inning break" && isSuperOver) {
    return "Super Over Innings Break";
  }

  // Match abandoned
  if (matchStatus === "abandoned") {
    return "Match Abandoned";
  }

  // Match completed
  if (matchStatus === "completed") {
    return getMatchResult(matchDetails);
  }

  // Normal match: toss information during first innings
  if (
    !isSuperOver &&
    (matchStatus === "toss happend" ||
      (matchStatus === "in progress" && !isSecondInningStarted))
  ) {
    if (!toss?.tossWinner || !toss?.tossDecision) return "";

    return `${toss.tossWinner} opt to ${toss.tossDecision}`;
  }

  // Super Over: first innings
  if (isSuperOver && isSuperOverInProgress) {
    if (superOver?.currentInning === 1) {
      return "Super Over in progress";
    }
  }

  // Normal second innings or Super Over second innings
  const isNormalChasing =
    matchStatus === "in progress" && isSecondInningStarted && !isSuperOver;

  const isSuperOverChasing =
    isSuperOver && isSuperOverInProgress && superOver?.currentInning === 2;

  if (isNormalChasing || isSuperOverChasing) {
    const inning = getCurrentInning(matchDetails);

    if (!inning) return "";

    const target = isSuperOverChasing ? superOver.targetScore : targetScore;

    const runsNeeded = Math.max(0, (target || 0) - (inning.totalScore || 0));

    const totalBalls = (inning.totalOvers || 0) * 6;

    const ballsBowled =
      (inning.currentOvers || 0) * 6 + (inning.currentOverBalls || 0);

    const ballsRemaining = Math.max(0, totalBalls - ballsBowled);

    const chasingTeam = inning.battingTeam?.name;

    if (!chasingTeam) return "";

    if (runsNeeded === 0) {
      return `${chasingTeam} won the ${
        isSuperOverChasing ? "Super Over" : "match"
      }`;
    }

    return `${chasingTeam} needs ${runsNeeded} runs in ${ballsRemaining} balls`;
  }

  return "";
};

export const getMatchResult = (matchDetails) => {
  const result = matchDetails?.matchResult;

  if (!result) {
    return matchDetails?.matchStatus === "abandoned" ? "Match Abandoned" : "";
  }

  if (result.status === "Win") {
    return `${ellipsize(result.winningTeam, 15)} won by ${result.winningMargin}`;
  }

  if (result.status === "Tie") return "Match Tied";

  if (result.status === "Super Over") {
    return `${ellipsize(result.winningTeam, 15)} won the Super Over`;
  }

  if (result.status === "Super Over Tie") return "Super Over Tied";

  return "";
};


export const getYetToBatPlayers = (inning) => {
  const playing11 = inning?.battingTeam?.playing11 || [];
  const battingPlayers = getBattingPlayers(inning);

  const battedPlayerIds = new Set(
    battingPlayers?.map((player) => String(player?.playerId)),
  );

  return playing11.filter(
    (player) =>
      player?.playerId != null &&
      !battedPlayerIds?.has(String(player?.playerId)),
  );
};