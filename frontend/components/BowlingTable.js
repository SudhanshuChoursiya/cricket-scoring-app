import React from "react";
import { View, Text } from "react-native";

import styles from "../styles/matchScorecardStyles.js";

import {
  getOvers,
  getEconomy,
  getBowlingPlayers,
} from "../utils/scorecardUtils.js";

import { ellipsize } from "../utils/textUtils.js";

const BowlingTable = ({ inning }) => {
  const players = getBowlingPlayers(inning);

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
          Bowler
        </Text>

        <Text style={styles.table_header_text}>O</Text>
        <Text style={styles.table_header_text}>R</Text>
        <Text style={styles.table_header_text}>W</Text>
        <Text style={styles.table_header_text}>M</Text>

        <Text
          style={[styles.table_header_text, styles.economyRate_header_text]}
        >
          ER
        </Text>
      </View>

      {players.map((player, index) => (
        <View style={styles.table_row} key={player.playerId || index}>
          <Text style={[styles.player_name, styles.player_column]}>
            {ellipsize(player.name, 15)}
          </Text>

          <Text style={styles.table_cell}>
            {getOvers(player.ballsBowled || 0)}
          </Text>

          <Text style={styles.table_cell}>{player.runsConceded || 0}</Text>

          <Text style={styles.table_cell}>{player.wickets || 0}</Text>

          <Text style={styles.table_cell}>{player.maidenOvers || 0}</Text>

          <Text style={[styles.table_cell, styles.economyRate_cell]}>
            {getEconomy(player.runsConceded, player.ballsBowled)}
          </Text>
        </View>
      ))}
    </View>
  );
};

export default BowlingTable;
