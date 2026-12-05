import { StyleSheet } from "react-native";

import { normalize, normalizeVertical } from "../utils/responsive.js";

import { FONTS, FONT_SIZES } from "../constants/typography.js";

const styles = StyleSheet.create({
  // Main Wrapper
  wrapper: {
    flex: 1,
    backgroundColor: "#F2F2F2",
  },

  // Create Tournament Section
  section_wrapper: {
    marginHorizontal: normalize(16),
  },

  tournament_screen_spinner_wrapper: {
    flex: 1,
    marginBottom: normalizeVertical(60),
  },

  create_new_tournament_btn: {
    backgroundColor: "#1A4DA1",
    marginVertical: normalizeVertical(20),
    paddingHorizontal: normalize(5),
    paddingVertical: normalizeVertical(12),
    borderRadius: normalize(10),
  },

  create_new_tournament_btn_text: {
    fontSize: FONT_SIZES.md,
    textAlign: "center",
    color: "#FFFFFF",
    textTransform: "capitalize",
    fontFamily: FONTS.bold,
  },

  // Tournaments List
  tournaments_scroll_content: {
    paddingBottom: normalizeVertical(30),
  },

  tournaments_wrapper: {
    marginHorizontal: normalize(16),
    marginBottom: normalizeVertical(48),
    gap: normalizeVertical(16),
  },

  // Tournament Card
  tournament_card: {
    backgroundColor: "#FFFFFF",
    borderRadius: normalize(12),
    padding: normalize(16),
    borderWidth: 1,
    borderColor: "#E1E1E1",
  },

  tournament_card_header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  tournament_location: {
    flex: 1,
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.medium,
    color: "#777777",
    marginRight: normalize(8),
    textTransform: "capitalize",
  },

  tournament_divider: {
    height: 1,
    backgroundColor: "#DDDDDD",
    marginVertical: normalizeVertical(9),
  },

  tournament_name: {
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.medium,
    color: "#444444",
  },

  tournament_date: {
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.medium,
    color: "#777777",
  },

  // Tournament Status Badge
  tournament_status_wrapper: {
    paddingHorizontal: normalize(11),
    paddingVertical: normalizeVertical(5),
    borderRadius: normalize(12),
    alignItems: "center",
    justifyContent: "center",
  },

  tournament_status: {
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
});

export default styles;
