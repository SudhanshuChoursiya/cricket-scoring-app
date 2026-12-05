import React from "react";
import { View, Text } from "react-native";

import styles from "../styles/matchesStyles.js";

const MatchStatusBadge = ({ status }) => {
  const getStatusDetails = () => {
    switch (status) {
      case "completed":
        return {
          label: "Completed",
          badgeStyle: styles.bg_green,
        };

      case "abandoned":
        return {
          label: "Abandoned",
          badgeStyle: styles.bg_red,
        };

      case "ended":
        return {
          label: "In review",
          badgeStyle: styles.bg_orange,
        };

      case "in progress":
        return {
          label: "Live",
          badgeStyle: styles.bg_red,
        };

      case "inning break":
        return {
          label: "Innings break",
          badgeStyle: styles.bg_orange,
        };

      default:
        return {
          label: "Upcoming",
          badgeStyle: styles.bg_blue,
        };
    }
  };

  const { label, badgeStyle } = getStatusDetails();

  return (
    <View style={[styles.match_status_badge_wrapper, badgeStyle]}>
      <Text style={styles.match_status_badge}>{label}</Text>
    </View>
  );
};

export default MatchStatusBadge;
