import mongoose from "mongoose";

// Player Schema (per-match stats)

const PlayerSchema = new mongoose.Schema({
  playerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Player",
  },
  name: String,
  runs: { type: Number, default: 0 },
  balls: { type: Number, default: 0 },
  fours: { type: Number, default: 0 },
  sixes: { type: Number, default: 0 },
  isOut: { type: Boolean, default: false },
  outMethod: { type: String, default: null },
  runOutBy: {
    type: String,
    default: null,
  },
  caughtBy: { type: String, default: null },
  dismissBy: { type: String, default: null },
  onStrike: { type: Boolean, default: false },
  ballsBowled: { type: Number, default: 0 },
  wickets: { type: Number, default: 0 },
  overs: { type: Number, default: 0 },
  runsConceded: { type: Number, default: 0 },
  dotBalls: { type: Number, default: 0 },
  maidenOvers: {
    type: Number,
    default: 0,
  },
  catches: {
    type: Number,
    default: 0,
  },
  runOuts: {
    type: Number,
    default: 0,
  },
  stumpings: {
    type: Number,
    default: 0,
  },
});

// Team Schema
const TeamSchema = new mongoose.Schema({
  teamId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Team",
  },
  name: String,
  playing11: [PlayerSchema],
  substitutes: [PlayerSchema],
  captain: {
    name: String,
    captainId: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
  },
});

// Inning Schema
const InningSchema = new mongoose.Schema({
  battingTeam: TeamSchema,
  bowlingTeam: TeamSchema,

  currentBatsmen: { type: [PlayerSchema], default: [] },
  currentBowler: { type: PlayerSchema, default: null },

  currentOverBalls: { type: Number, default: 0 },
  currentOvers: { type: Number, default: 0 },
  currentOverTimeline: [
    {
      overNumber: Number,
      ballNumber: Number,
      runs: Number,
      isFour: Boolean,
      isSix: Boolean,
      isWide: Boolean,
      isNoball: Boolean,
      isLegBye: Boolean,
      isBye: Boolean,
      isDeadBall: Boolean,
      isWicket: Boolean,
      outMethod: String,
      outEnd: {
        type: String,
        default: "striker",
      },
      currentBowlerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Player",
      },
      strikeBatsmanId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Player",
      },
      nonStrikeBatsmanId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Player",
      },
      fielderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Player",
        default: null,
      },
    },
  ],

  totalScore: { type: Number, default: 0 },

  wicketsFallen: { type: Number, default: 0 },
  totalOvers: { type: Number },
  extras: {
    wides: { type: Number, default: 0 },
    noBalls: { type: Number, default: 0 },
    byes: { type: Number, default: 0 },
    legByes: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
  },
  fallOfWickets: [
    {
      wicket: {
        type: Number,
        required: true,
      },
      score: {
        type: Number,
        required: true,
      },
      playerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Player",
        default: null,
      },
      playerName: {
        type: String,
        required: true,
      },
      overs: {
        type: String,
        required: true,
      },
    },
  ],
});

// Match Schema
const MatchSchema = new mongoose.Schema({
  tournamentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Tournament",
  },
  tournamentName: {
    type: String,
    ref: "Tournament",
  },
  inning1: InningSchema,
  inning2: InningSchema,

  currentInning: { type: Number, default: 1 },
  targetScore: { type: Number, default: null },

  matchStatus: {
    type: String,
    enum: [
      "no toss",
      "toss happend",
      "in progress",
      "inning break",
      "ended",
      "abandoned",
      "completed",
    ],
    default: "no toss",
  },
  toss: {
    tossWinner: { type: String, default: null },
    tossDecision: {
      type: String,
      enum: ["bat", "ball", null],
      default: null,
    },
  },

  teamA: TeamSchema,
  teamB: TeamSchema,

  matchPlace: {
    city: String,
    ground: String,
  },

  matchStage: { type: String },
  startTime: { type: Date },
  matchDate: {
    type: Date,
    default: Date.now,
  },
  matchResult: {
    status: {
      type: String,
      enum: ["Win", "Tie", "Super Over", "Super Over Tie", "abandoned", null],
      default: null,
    },
    winningTeamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      default: null,
    },
    
    winningTeam: { type: String, default: null },

    winningMargin: { type: String, default: null },
  },

  shownBatsmanProfileIds: {
    type: [mongoose.Schema.Types.ObjectId],
    default: [],
  },

  shownBowlerProfileIds: {
    type: [mongoose.Schema.Types.ObjectId],
    default: [],
  },
  // flags
  isSelectNewBatsmanPending: { type: Boolean, default: false },
  isOverChangePending: { type: Boolean, default: false },
  isInningChangePending: { type: Boolean, default: false },
  isSecondInningStarted: { type: Boolean, default: false },
  isSuperOver: { type: Boolean, default: false },
  isSuperOverInProgress: { type: Boolean, default: false },

  superOver: {
    inning1: InningSchema,
    inning2: InningSchema,
    currentInning: { type: Number },
    targetScore: { type: Number },
  },
  manOfTheMatch: {
    playerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Player",
      default: null,
    },
    playerName: {
      type: String,
      default: null,
    },
    teamName: {
      type: String,
      default: null,
    },
    awardedFor: {
      type: [String],
      enum: ["batting", "bowling", "fielding"],
      default: [],
    },
    performance: {
      runs: { type: Number, default: 0 },
      ballsFaced: { type: Number, default: 0 },
      fours: {
        type: Number,
        default: 0,
      },
      sixes: {
        type: Number,
        default: 0,
      },

      strikeRate: { type: Number, default: null },

      wickets: { type: Number, default: 0 },
      ballsBowled: { type: Number, default: 0 },
      runsConceded: { type: Number, default: 0 },
      dotBalls: { type: Number, default: 0 },

      economy: { type: Number, default: null },

      catches: { type: Number, default: 0 },
      runOuts: { type: Number, default: 0 },
      stumpings: { type: Number, default: 0 },
    },
  },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "UserSignup" },
});

// Match Model
export const MatchModel = mongoose.model("Match", MatchSchema);
