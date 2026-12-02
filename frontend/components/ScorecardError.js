import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

import styles from "../styles/matchScorecardStyles.js";

const ScorecardError = ({ onRetry }) => {
  return (
    <View style={styles.not_found_wrapper}>
      <Text style={styles.not_found_text}>Unable to load match scorecard</Text>

      <TouchableOpacity style={styles.retry_btn} onPress={onRetry}>
        <Text style={styles.retry_btn_text}>Retry</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ScorecardError;
