import React from "react";
import { View, Text } from "react-native";

import styles from "../styles/matchScorecardStyles.js";

import YetToBat from "./YetToBat.js";

import {
  getBattingPlayers,
  getStrikeRate,
  getExtras,
  getYetToBatPlayers,
  getDismissalText,
  getEconomy,
  getOvers,
} from "../utils/scorecardUtils.js";

const BattingTable = ({ inning, matchStatus }) => {
  const players = getBattingPlayers(inning);
  const extras = getExtras(inning);
  const yetToBatPlayers = getYetToBatPlayers(inning);

  return (
    <View style={styles.table_wrapper}>
      <View style={styles.table_header}>
        <Text
          style={[
            styles.table_header_text,
            styles.player_column,
            { textAlign: "left" },
          ]}
        >
          Batter
        </Text>

        <Text style={styles.table_header_text}>R</Text>
        <Text style={styles.table_header_text}>B</Text>
        <Text style={styles.table_header_text}>4s</Text>
        <Text style={styles.table_header_text}>6s</Text>

        <Text style={[styles.table_header_text, styles.strikeRate_header_text]}>
          SR
        </Text>
      </View>

      {players.map((player, index) => {
        const isOnStrike =
          player.onStrike ||
          inning?.currentBatsmen?.some(
            (batsman) =>
              String(batsman.playerId) === String(player.playerId) &&
              batsman.onStrike,
          );

        return (
          <View style={styles.table_row} key={player.playerId || index}>
            <View style={styles.player_column}>
              <View style={styles.player_name_wrapper}>
                <Text style={styles.player_name}>{player.name}</Text>

                {isOnStrike && <Text style={styles.on_strike_icon}>*</Text>}
              </View>

              <Text style={styles.dismissal_text}>
                {getDismissalText(player)}
              </Text>
            </View>

            <Text style={styles.table_cell}>{player.runs || 0}</Text>
            <Text style={styles.table_cell}>{player.balls || 0}</Text>
            <Text style={styles.table_cell}>{player.fours || 0}</Text>
            <Text style={styles.table_cell}>{player.sixes || 0}</Text>

            <Text style={[styles.table_cell, styles.strikeRate_cell]}>
              {getStrikeRate(player.runs, player.balls)}
            </Text>
          </View>
        );
      })}

      <View style={styles.extras_wrapper}>
        <Text style={styles.extras_text}>Extras</Text>

        <Text style={styles.extras_value}>
          {extras.total} (Wd {extras.wides}, Nb {extras.noBalls}, B{" "}
          {extras.byes}, Lb {extras.legByes})
        </Text>
      </View>

      <View style={styles.total_wrapper}>
        <Text style={styles.total_text}>Total</Text>

        <View style={styles.total_right}>
          <Text style={styles.total_value}>
            {inning?.totalScore || 0}/{inning?.wicketsFallen || 0} (
            {getOvers(
              (inning?.currentOvers || 0) * 6 + (inning?.currentOverBalls || 0),
            )}
            )
          </Text>

          <Text style={styles.total_crr}>
            CRR{" "}
            {getEconomy(
              inning?.totalScore || 0,
              (inning?.currentOvers || 0) * 6 + (inning?.currentOverBalls || 0),
            )}
          </Text>
        </View>
      </View>

      <YetToBat players={yetToBatPlayers} matchStatus={matchStatus} />
    </View>
  );
};

export default BattingTable;
