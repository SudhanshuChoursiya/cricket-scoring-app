import React from "react";
import { View, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";

import styles from "../styles/matchScorecardStyles.js";
import ScrollingText from "./ScrollingText.js";

const ScorecardHeader = ({ title, navigation }) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.back_btn}
        onPress={() => navigation.goBack()}
      >
        <Icon name="arrow-back" style={styles.back_arrow_icon} />
      </TouchableOpacity>

      <ScrollingText text={title} style={styles.label} fitWidth="85%" />
    </View>
  );
};

export default ScorecardHeader;
