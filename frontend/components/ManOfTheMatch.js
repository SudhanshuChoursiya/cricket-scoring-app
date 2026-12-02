import React from "react";
import { View, Text } from "react-native";
import styles from "../styles/matchScorecardStyles.js";
import Icon from "react-native-vector-icons/MaterialIcons";
import { getManOfTheMatchPerformance } from "../utils/scorecardUtils.js";
import { ellipsize, formatTeamName } from "../utils/textUtils.js";

const ManOfTheMatch = ({ matchDetails }) => {
  const player = matchDetails?.manOfTheMatch;

  const performance = getManOfTheMatchPerformance(matchDetails);

  return (
    <View style={styles.motm_card}>
      {/* Award Header */}
      <View style={styles.motm_header}>
        <View style={styles.motm_header_left}>
          <Icon name="emoji-events" style={styles.mom_header_icon} />

          <Text style={styles.motm_header_title}>PLAYER OF THE MATCH</Text>
        </View>

        <View style={styles.motm_award_badge}>
          <Text style={styles.motm_award_badge_text}>WINNER</Text>
        </View>
      </View>

      {/* Player Spotlight */}
      <View style={styles.motm_spotlight}>
        <View style={styles.motm_trophy_circle}>
          <Icon name="workspace-premium" style={styles.mom_trophy_icon} />
        </View>

        <Text style={styles.motm_player_name}>
          {ellipsize(player.playerName, 15)}
        </Text>

        {!!player.teamName && (
          <Text style={styles.motm_player_team}>
            {ellipsize(player.teamName, 20)}
          </Text>
        )}
      </View>

      {/* Performance */}
      {performance && (
        <View style={styles.motm_performance_wrapper}>
          <Text style={styles.motm_performance_heading}>MATCH PERFORMANCE</Text>

          {/* Batting */}
          {performance.batted && (
            <View style={styles.motm_category_wrapper}>
              <View style={styles.motm_category_header}>
                <Text style={styles.motm_category_title}>BATTING</Text>
              </View>

              <View style={styles.motm_stats_row}>
                {[
                  { value: performance.runs, label: "RUNS" },
                  { value: performance.balls, label: "BALLS" },
                  { value: performance.fours, label: "FOURS" },
                  { value: performance.sixes, label: "SIXES" },
                  { value: performance.strikeRate, label: "SR" },
                ].map((item) => (
                  <View style={styles.motm_stat_box} key={item.label}>
                    <Text
                      style={styles.motm_stat_number}
                      numberOfLines={1}
                      adjustsFontSizeToFit
                      minimumFontScale={0.75}
                    >
                      {item.value}
                    </Text>

                    <Text style={styles.motm_stat_caption}>{item.label}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Bowling */}
          {performance.bowled && (
            <View style={styles.motm_category_wrapper}>
              <View style={styles.motm_category_header}>
                <Text style={styles.motm_category_title}>BOWLING</Text>
              </View>

              <View style={styles.motm_stats_row}>
                {[
                  { value: performance.bowlingOvers, label: "OVERS" },
                  { value: performance.runsConceded, label: "RUNS" },
                  { value: performance.wickets, label: "WICKETS" },
                  { value: performance.economy, label: "ECONOMY" },
                ].map((item) => (
                  <View style={styles.motm_stat_box} key={item.label}>
                    <Text
                      style={styles.motm_stat_number}
                      numberOfLines={1}
                      adjustsFontSizeToFit
                      minimumFontScale={0.75}
                    >
                      {item.value}
                    </Text>

                    <Text style={styles.motm_stat_caption}>{item.label}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {!performance.batted && !performance.bowled && (
            <Text style={styles.motm_empty_text}>
              Performance statistics unavailable
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

export default ManOfTheMatch;
