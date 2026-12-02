import React from "react";
import { View, Text, TouchableOpacity} from "react-native";
import styles from "../styles/matchScorecardStyles.js";
import Collapsible from "react-native-collapsible";
import Icon from "react-native-vector-icons/MaterialIcons";

import { ellipsize } from "../utils/textUtils.js";

const ScorecardAccordion = ({
  title,
  subtitle,
  score,
  overs,
  expanded,
  onPress,
  children,
}) => {
  return (
    <View style={styles.inning_wrapper}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPress}
        style={[styles.inning_header, expanded && styles.inning_header_active]}
      >
        <View style={styles.inning_header_left}>
          <Text style={styles.inning_heading}>{ellipsize(title, 15)}</Text>

          <Text style={styles.inning_subtitle}>{subtitle}</Text>
        </View>

        <View style={styles.inning_header_right}>
          <View style={styles.inning_score_wrapper}>
            <Text style={styles.inning_score}>{score}</Text>
            <Text style={styles.inning_overs_small}>{overs} Ov</Text>
          </View>

          <View style={styles.dropdown_icon_wrapper}>
            <Icon
              name={expanded ? "keyboard-arrow-up" : "keyboard-arrow-down"}
              style={styles.dropdown_icon}
            />
          </View>
        </View>
      </TouchableOpacity>

      {/* Collapsible Content */}
      <Collapsible collapsed={!expanded} duration={300} easing="easeOutCubic">
        {children}
      </Collapsible>
    </View>
  );
};

export default ScorecardAccordion;
