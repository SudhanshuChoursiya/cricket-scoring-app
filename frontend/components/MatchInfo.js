import React from "react";
import { View, Text } from "react-native";
import styles from "../styles/matchScorecardStyles.js";
import { ellipsize, formatMatchDate } from "../utils/textUtils.js";

const MatchInfo = ({ matchDetails }) => {
  const data = [
    {
      label: "Date",
      value: formatMatchDate(matchDetails?.matchDate) || "-",
    },
    {
      label: "Toss",
      value:
        matchDetails?.matchStatus === "no toss"
          ? "Toss will commence shortly"
          : matchDetails?.toss?.tossWinner && matchDetails?.toss?.tossDecision
            ? `${ellipsize(matchDetails.toss.tossWinner, 15)} opt to ${matchDetails.toss.tossDecision}`
            : "-",
    },
    {
      label: "Venue",
      value:
        `${ellipsize(matchDetails?.matchPlace?.ground, 15) || ""}${
          matchDetails?.matchPlace?.city
            ? `, ${ellipsize(matchDetails.matchPlace.city, 15)}`
            : ""
        }` || "-",
    },
  ];

  return (
    <View style={styles.info_container}>
      <View style={styles.info_section_header}>
        <Text style={styles.info_section_title}>Match Info</Text>
      </View>

      <View style={styles.info_rows_container}>
        {data.map((item, index) => (
          <View style={styles.info_row} key={index}>
            <Text style={styles.info_label}>{item.label}</Text>
            <Text style={styles.info_value}>{item.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default MatchInfo;
