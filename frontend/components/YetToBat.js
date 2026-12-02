import React from "react";
import { View, Text} from "react-native";
import styles from "../styles/matchScorecardStyles.js";

const YetToBat = ({ players,matchStatus }) => {
  if (!players?.length) return null;

  const playerNames = players.map((player) => player.name).filter(Boolean);

  if (!playerNames?.length) return null;

  return (
    <View style={styles.yet_to_bat_wrapper}>
      <Text style={styles.yet_to_bat_heading}>
        {matchStatus==="completed" ? "Did not bat" : "Yet to bat"}
      </Text>

      <Text style={styles.yet_to_bat_player_names}>{playerNames.join(", ")}</Text>
    </View>
  );
};

export default YetToBat;
