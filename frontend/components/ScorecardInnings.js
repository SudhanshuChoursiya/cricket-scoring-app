import React from "react";
import { View, Text } from "react-native";

import styles from "../styles/matchScorecardStyles.js";

import BattingTable from "./BattingTable.js";
import BowlingTable from "./BowlingTable.js";
import FallOfWickets from "./FallOfWickets.js";
import ScorecardAccordion from "./ScorecardAccordion.js";

import { getOvers } from "../utils/scorecardUtils.js";

const ScorecardInnings = ({
  matchDetails,
  expandedInnings,
  handleToggleInning
}) => {
  const isInitialPlayersSelected = (inning) =>
    inning?.currentBatsmen?.length === 2 && !!inning?.currentBowler;

  const innings = [
    ...(isInitialPlayersSelected(matchDetails?.inning1)
      ? [matchDetails.inning1]
      : []),

    ...(matchDetails?.currentInning === 2 &&
    matchDetails?.isSecondInningStarted &&
    isInitialPlayersSelected(matchDetails?.inning2)
      ? [matchDetails.inning2]
      : []),
  ];

  const superOverInnings = [
    ...(isInitialPlayersSelected(matchDetails?.superOver?.inning1)
      ? [matchDetails.superOver.inning1]
      : []),

    ...(matchDetails?.superOver?.currentInning === 2 &&
    matchDetails?.isSecondInningStarted &&
    isInitialPlayersSelected(matchDetails?.superOver?.inning2)
      ? [matchDetails.superOver.inning2]
      : []),
  ];

  const renderInning = (inning, inningId, inningLabel) => {
    if (!inning?.battingTeam?.name) return null;

    const totalBalls =
      (inning.currentOvers || 0) * 6 + (inning.currentOverBalls || 0);

    return (
      <ScorecardAccordion
        key={inningId}
        title={inning.battingTeam.name}
        subtitle={inningLabel}
        score={`${inning.totalScore || 0}/${inning.wicketsFallen || 0}`}
        overs={getOvers(totalBalls)}
        expanded={expandedInnings.includes(inningId)}
        onPress={() => handleToggleInning(inningId)}
      >
        <BattingTable inning={inning} matchStatus={matchDetails?.matchStatus} />

        <BowlingTable inning={inning} />

        <FallOfWickets inning={inning} />
      </ScorecardAccordion>
    );
  };

  return (
    <>
      {/* Regular Innings */}
      {innings.length > 0 && (
        <View style={styles.scorecard_section}>
          {innings.map((inning, index) =>
            renderInning(
              inning,
              `inning-${index + 1}`,
              `${index + 1}${index === 0 ? "st" : "nd"} Innings`,
            ),
          )}
        </View>
      )}

      {/* Super Over Innings */}
      {superOverInnings.length > 0 && (
        <View style={styles.super_over_wrapper}>
          <Text style={styles.super_over_heading}>Super Over</Text>

          {superOverInnings.map((inning, index) =>
            renderInning(
              inning,
              `super-over-inning-${index + 1}`,
              `Super Over - ${index + 1}${index === 0 ? "st" : "nd"} Innings`,
            ),
          )}
        </View>
      )}
    </>
  );
};

export default ScorecardInnings;
