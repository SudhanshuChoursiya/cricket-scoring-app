import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import moment from "moment";

import styles from "../styles/matchesStyles.js";
import MatchStatusBadge from "./MatchStatusBadge.js";

import { getMatchStatus } from "../utils/scorecardUtils.js";

const MatchCard = ({ match, onPress }) => {
  const formatDate = (date) => {
    if (!date || !moment(date).isValid()) return "";

    return moment(date).format("DD-MMM-YY");
  };

  const formatOvers = (inning) => {
    if (!inning) return "0.0 Ov";

    const overs = inning.currentOvers ?? 0;
    const balls = inning.currentOverBalls ?? 0;

    return `${overs}.${balls} Ov`;
  };

  const getMatchTitle = () => {
    if (match.matchStage) return match.matchStage;

    if (match.tournamentId) {
      return match.tournamentName || "Tournament Match";
    }

    return "Individual Match";
  };

  const status = getMatchStatus(match);

  const innings = [
    {
      id: "inning1",
      inning: match.inning1,
    },
    {
      id: "inning2",
      inning: match.inning2,
    },
  ].filter(({ inning }) => inning);

  const totalOvers =
    match.inning1?.totalOvers ?? match.inning2?.totalOvers ?? "-";

  const matchPlace = [match.matchPlace?.ground, match.matchPlace?.city]
    .filter(Boolean)
    .join(", ");

  return (
    <TouchableOpacity
      style={styles.match_card}
      onPress={onPress}
    >
      <View style={styles.match_card_header}>
        <Text style={styles.match_title} numberOfLines={1}>
          {getMatchTitle()}
        </Text>

        <MatchStatusBadge status={match.matchStatus} />
      </View>

      <Text style={styles.match_meta} numberOfLines={1}>
        {formatDate(match.matchDate)}
        {"  |  "}
        {totalOvers} Ov.
        {matchPlace && `  |  ${matchPlace}`}
      </Text>

      <View style={styles.match_divider} />

      {innings.map(({ id, inning }) => (
        <View style={styles.inning_score_row} key={id}>
          <Text style={styles.inning_team_name} numberOfLines={1}>
            {inning.battingTeam?.name || "Team"}
          </Text>

          <View style={styles.inning_score_wrapper}>
            <Text style={styles.inning_score}>
              {inning.totalScore ?? 0}/{inning.wicketsFallen ?? 0}
            </Text>

            <Text style={styles.inning_overs}>({formatOvers(inning)})</Text>
          </View>
        </View>
      ))}

      {innings.length > 0 && <View style={styles.match_divider} />}

      {status && (
        <Text style={styles.match_status} numberOfLines={2}>
          {status}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default MatchCard;
