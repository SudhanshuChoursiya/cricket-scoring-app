
import React from "react";
import { View, Text } from "react-native";

import styles from "../styles/matchScorecardStyles.js";

import { getFallOfWickets } from "../utils/scorecardUtils.js";
import { ellipsize } from "../utils/textUtils.js";

const FallOfWickets = ({ inning }) => {
  const wickets = getFallOfWickets(inning);

  if (!wickets?.length) {
    return null;
  }

  return (
    <View style={styles.fall_of_wickets_wrapper}>
      <View style={styles.fow_header}>
        <Text
          style={[
            styles.fow_header_text,
            styles.fow_player_column,
          ]}
        >
          Fall of Wickets
        </Text>

        <Text
          style={[
            styles.fow_header_text,
            styles.fow_score_column,
          ]}
        >
          Score
        </Text>

        <Text
          style={[
            styles.fow_header_text,
            styles.fow_over_column,
          ]}
        >
          Over
        </Text>
      </View>

      {wickets.map((item, index) => (
        <View style={styles.fow_row} key={index}>
          <Text
            style={[
              styles.fow_player_name,
              styles.fow_player_column,
            ]}
          >
            {ellipsize(item.playerName, 15)}
          </Text>

          <Text
            style={[
              styles.fow_value,
              styles.fow_score_column,
            ]}
          >
            {`${item.score} - ${item.wicket}`}
          </Text>

          <Text
            style={[
              styles.fow_value,
              styles.fow_over_column,
            ]}
          >
            {item.overs}
          </Text>
        </View>
      ))}
    </View>
  );
};

export default FallOfWickets;
