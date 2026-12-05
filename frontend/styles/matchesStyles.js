import { StyleSheet } from "react-native";

import { normalize, normalizeVertical } from "../utils/responsive.js";

import { FONTS, FONT_SIZES } from "../constants/typography.js";

const styles = StyleSheet.create({
  // Main Wrapper
  wrapper: {
    flex: 1,
    backgroundColor: "#F2F2F2",
  },

  // Create Match Section
  section_wrapper: {
    marginHorizontal: normalize(16),
  },

  matches_screen_spinner_wrapper: {
    flex: 1,
    marginBottom: normalizeVertical(85),
  },

  tournament_matches_screen_spinner_wrapper: {
    flex: 1,
    marginBottom: normalizeVertical(60),
  },

  create_new_match_btn: {
    backgroundColor: "#1A4DA1",
    marginVertical: normalizeVertical(20),
    paddingHorizontal: normalize(5),
    paddingVertical: normalizeVertical(12),
    borderRadius: normalize(10),
  },

  create_new_match_btn_text: {
    fontSize: FONT_SIZES.md,
    textAlign: "center",
    color: "#FFFFFF",
    textTransform: "capitalize",
    fontFamily: FONTS.bold,
  },

  // Matches List
  matches_scroll_content: {
    paddingBottom: normalizeVertical(30),
  },

  matches_wrapper: {
    marginHorizontal: normalize(16),
    marginBottom: normalizeVertical(48),
    gap: normalizeVertical(16),
  },

  // Match Card
  match_card: {
    backgroundColor: "#FFFFFF",
    borderRadius: normalize(12),
    padding: normalize(16),
    borderWidth: 1,
    borderColor: "#E1E1E1",
  },

  match_card_header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  match_title: {
    flex: 1,
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.medium,
    color: "#444444",
    marginRight: normalize(8),
    textTransform: "capitalize",
  },

  match_meta: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    color: "#777777",
    paddingVertical: normalizeVertical(5),
    textTransform: "capitalize",
  },

  match_divider: {
    height: 1,
    backgroundColor: "#DDDDDD",
    marginVertical: normalizeVertical(9),
  },

  // Innings Score
  inning_score_row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: normalizeVertical(5),
  },

  inning_team_name: {
    flex: 1,
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.medium,
    color: "#444444",
    marginRight: normalize(8),
  },

  inning_score_wrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: normalize(5),
  },

  inning_score: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    color: "#444444",
  },

  inning_overs: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    color: "#777777",
  },

  // Match Status badge
  match_status_badge_wrapper: {
    paddingHorizontal: normalize(11),
    paddingVertical: normalizeVertical(5),
    borderRadius: normalize(12),
    alignItems: "center",
    justifyContent: "center",
  },

  match_status_badge: {
    fontSize: FONT_SIZES.xs,
    fontFamily: FONTS.semiBold,
    color: "#FFFFFF",
    textTransform: "capitalize",
  },

  bg_red: {
    backgroundColor: "#E21F26",
  },
  bg_orange: {
    backgroundColor: "#f48441",
  },
  bg_green: {
    backgroundColor: "#14B492",
  },

  bg_blue: {
    backgroundColor: "#1A4DA1",
  },

  // Match Status
  match_status: {
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.medium,
    color: "#444444",
  },

  // Empty State
  not_found_wrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    
  },

  not_found_text: {
    color: "#696969",
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
  },

  tournament_header: {
    paddingTop: normalizeVertical(38),
    paddingBottom: normalizeVertical(20),
    backgroundColor: "#E21F26",
    flexDirection: "row",
    alignItems: "center",
    gap: normalize(15),
    paddingHorizontal: normalize(20),
  },

  back_btn: {
    justifyContent: "center",
    alignItems: "center",
  },
  
  back_arrow_icon: {
    fontSize: normalize(26),
    color: "white",
  },

  tournament_label: {
    fontSize: FONT_SIZES.xxl,
    color: "white",
    paddingHorizontal: normalize(13),
    fontFamily: FONTS.semiBold,
  },
});

export default styles;
