import React from "react";
import { View, Text} from "react-native";
import styles from "../styles/matchScorecardStyles.js";
import { getMatchStatus } from "../utils/scorecardUtils.js";

const MatchStatus = ({matchDetails}) => {
  const status=getMatchStatus(matchDetails)
  if (!status) return null;

  return (
    <View>
      <Text style={styles.match_status_text} numberOfLines={2}>
        {status}
      </Text>
    </View>
  );
};

export default MatchStatus;