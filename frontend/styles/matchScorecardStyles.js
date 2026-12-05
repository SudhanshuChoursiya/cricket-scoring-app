import { StyleSheet } from "react-native";
import { normalize, normalizeVertical } from "../utils/responsive.js";
import { FONTS, FONT_SIZES } from "../constants/typography.js";

const styles = StyleSheet.create({
  //main screen
  wrapper: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    width: "100%",
  },
  header: {
    paddingTop: normalizeVertical(38),
    paddingBottom: normalizeVertical(20),
    backgroundColor: "#E21F26",
    flexDirection: "row",
    alignItems: "center",
    gap: normalize(15),
    paddingHorizontal: normalize(20),
  },
  back_arrow_icon: {
    fontSize: normalize(26),
    color: "white",
  },
  scroll_content: {
    gap: normalizeVertical(20),
  },
  back_btn: {
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontSize: FONT_SIZES.xxl,
    color: "white",
    paddingHorizontal: normalize(13),
    fontFamily: FONTS.semiBold,
  },

  //match status
  match_status_wrapper: {
    backgroundColor: "white",
    padding: normalize(14),
    elevation: 1,
  },

  match_status_text: {
    color: "#14B492",
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
  },

  //scorecard accordian 
  
  inning_wrapper: {
    backgroundColor: "white",
    overflow: "hidden",
    elevation: 1,
  },

  inning_header: {
    height: normalizeVertical(70),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: normalize(14),
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#FFFFFF",
  },

  inning_header_active: {
    backgroundColor: "#F8FAFE",
    borderBottomWidth: 1,
    borderBottomColor: "#F8FAFE",
  },

  inning_header_left: {
    flex: 1,
    paddingRight: normalize(8),
  },

  inning_heading: {
    color: "#1A4DA1",
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
  },

  inning_subtitle: {
    color: "#888888",
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    marginTop: normalizeVertical(4),
  },

  inning_header_right: {
    flexDirection: "row",
    alignItems: "center",
    gap: normalize(10),
  },

  inning_score_wrapper: {
    alignItems: "flex-end",
  },

  inning_score: {
    color: "#222222",
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
  },

  inning_overs_small: {
    color: "#777777",
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    marginTop: normalizeVertical(2),
  },

  dropdown_icon_wrapper: {
    width: normalize(30),
    height: normalize(30),
    borderRadius: normalize(15),
    backgroundColor: "#F0F3F9",
    alignItems: "center",
    justifyContent: "center",
  },
  
  dropdown_icon: {
    color: "#1A4DA1",
    fontSize: FONT_SIZES.xxxl,
    fontFamily: FONTS.medium,
    lineHeight: normalize(26),
  },


  //batting and bowling table
  scorecard_section: {
    gap: normalizeVertical(20),
  },
  table_wrapper: {
    width: "100%",
  },
  table_header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    paddingVertical: normalizeVertical(10),
    paddingHorizontal: normalize(14),
  },
  table_header_text: {
    flex: 1,
    color: "#555555",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.bold,
    textAlign: "center",
  },
  strikeRate_header_text: {
    flex: 1.4,
  },
  economyRate_header_text: {
    flex: 1.4,
  },
  table_row: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: normalizeVertical(11),
    paddingHorizontal: normalize(14),
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  player_column: {
    flex: 4.8,
    alignItems: "flex-start",
  },
  player_name_wrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: normalize(5),
  },
  player_name: {
    color: "#1A4DA1",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.medium,
  },
  on_strike_icon: {
    color: "#1A4DA1",
    fontSize: normalize(18),
    transform: [{ translateY: -normalize(2) }],
  },
  dismissal_text: {
    color: "#777777",
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    marginTop: normalizeVertical(3),
  },
  table_cell: {
    flex: 1,
    color: "#444444",
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    textAlign: "center",
  },

  strikeRate_cell: {
    flex: 1.4,
  },
  economyRate_cell: {
    flex: 1.4,
  },

  extras_wrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: normalizeVertical(11),
    paddingHorizontal: normalize(14),
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  extras_text: {
    color: "#444444",
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.semiBold,
  },
  extras_value: {
    color: "#555555",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.regular,
    flex: 1,
    textAlign: "right",
  },
  total_wrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: normalizeVertical(11),
    paddingHorizontal: normalize(14),
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  total_text: {
    color: "#333333",
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.semiBold,
  },

  total_right: {
    flexDirection: "row",
    alignItems: "center",
    gap: normalize(12),
  },

  total_value: {
    color: "#333333",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.semiBold,
  },

  total_crr: {
    color: "#333333",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.semiBold,
  },

  yet_to_bat_wrapper: {
    paddingVertical: normalizeVertical(11),
    paddingHorizontal: normalize(14),
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
    gap: normalizeVertical(7),
  },

  yet_to_bat_heading: {
    color: "#333333",
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.semiBold,
  },

  yet_to_bat_player_names: {
    color: "#777777",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.medium,
    lineHeight: normalizeVertical(22),
  },

  // Fall of Wickets
  fall_of_wickets_wrapper: {
    width: "100%",
  },
  fow_header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    paddingVertical: normalizeVertical(10),
    paddingHorizontal: normalize(14),
    borderRadius: normalize(4),
  },

  fow_header_text: {
    color: "#555555",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.bold,
  },

  fow_player_column: {
    flex: 3,
    textAlign: "left",
  },

  fow_score_column: {
    flex: 1,
    textAlign: "center",
  },

  fow_over_column: {
    flex: 1,
    textAlign: "center",
  },
  fow_row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: normalizeVertical(11),
    paddingHorizontal: normalize(14),
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  fow_player_name: {
    color: "#1A4DA1",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.medium,
  },
  fow_value: {
    color: "#444444",
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    textAlign: "center",
  },
  // Super Over
  super_over_wrapper: {
    marginTop: normalizeVertical(10),
  },
  super_over_heading: {
    color: "#E21F26",
    fontSize: FONT_SIZES.xl,
    fontFamily: FONTS.bold,
    marginHorizontal: normalize(15),
    marginTop: normalizeVertical(15),
    marginBottom: normalizeVertical(10),
  },

  //man of the match 
  motm_card: {
    backgroundColor: "#FFFFFF",
    padding: normalize(14),
    overflow: "hidden",
    elevation: 1,
  },
  motm_header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: normalizeVertical(14),
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  motm_header_left: {
    flexDirection: "row",
    alignItems: "center",
    gap: normalize(8),
  },
  motm_header_title: {
    color: "#1A4DA1",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.semiBold,
    letterSpacing: 0.5,
  },
  motm_award_badge: {
    backgroundColor: "#F5C451",
    paddingHorizontal: normalize(10),
    paddingVertical: normalizeVertical(5),
    borderRadius: normalize(20),
  },
  motm_award_badge_text: {
    color: "#263957",
    fontSize: FONT_SIZES.xs,
    fontFamily: FONTS.semiBold,
    letterSpacing: 0.5,
  },
  motm_spotlight: {
    alignItems: "center",
    paddingVertical: normalizeVertical(14),
  },
  motm_trophy_circle: {
    width: normalize(62),
    height: normalize(62),
    borderRadius: normalize(32),
    backgroundColor: "#FFF8E5",
    borderWidth: 1.5,
    borderColor: "#D8AC48",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: normalizeVertical(6),
  },
  mom_header_icon:{
    fontSize:normalize(24),
    color:"#D8AC48"
  },
  mom_trophy_icon:{
    fontSize:normalize(45),
    color:"#D8AC48"
  },
  motm_player_name: {
    color: "#1A1A1A",
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.semiBold,
    textAlign: "center",
  },
  motm_player_team: {
    color: "#777777",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.regular,
    marginTop: normalizeVertical(5),
  },
  motm_performance_wrapper: {
    backgroundColor: "#F5F7FA",
    borderRadius: normalize(11),
    paddingVertical: normalizeVertical(14),
    paddingHorizontal: normalize(14),
    marginTop: normalizeVertical(4),
    borderWidth: 1,
    borderColor: "#EAECEF",
  },
  motm_performance_heading: {
    color: "#555555",
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.semiBold,
    letterSpacing: 0.5,
    marginBottom: normalizeVertical(13),
  },
  motm_category_wrapper: {
    marginBottom: normalizeVertical(14),
  },
  motm_category_header: {
    flexDirection: "row",
    alignItems: "center",
    gap: normalize(7),
    marginBottom: normalizeVertical(9),
  },
  motm_category_title: {
    color: "#1A4DA1",
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.semiBold,
  },
  motm_stats_row: {
    flexDirection: "row",
    flexWrap: "nowrap",
    gap: normalize(5),
  },
  motm_stat_box: {
    flex: 1,
    minWidth: 0,
    backgroundColor: "#FFFFFF",
    borderRadius: normalize(8),
    paddingVertical: normalizeVertical(11),
    paddingHorizontal: normalize(2),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E9F0",
  },
  motm_stat_number: {
    color: "#222222",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.semiBold,
    textAlign: "center",
  },
  motm_stat_caption: {
    color: "#777777",
    fontSize: FONT_SIZES.xxs,
    fontFamily: FONTS.medium,
    marginTop: normalizeVertical(4),
    textAlign: "center",
  },
  motm_empty_text: {
    color: "#777777",
    fontSize: FONT_SIZES.xxs,
    fontFamily: FONTS.regular,
    textAlign: "center",
    paddingVertical: normalizeVertical(10),
  },

  //match info 
  info_container: {
    width: "100%",
    backgroundColor: "#FFFFFF",
  },

info_section_header: {
    backgroundColor: "#F2F2F2",
    paddingHorizontal: normalize(14),
    paddingVertical: normalizeVertical(11),
  },

  info_section_title: {
    color: "#555555",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.bold,
  },

  info_rows_container: {
    paddingHorizontal: normalize(14),
  },

  info_row: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: normalizeVertical(11),
  },

  info_label: {
    width: "34%",
    color: "#777777",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.medium,
  },

  info_value: {
    flex: 1,
    color: "#333333",
    fontSize: FONT_SIZES.base,
    fontFamily: FONTS.medium,
    lineHeight: normalize(25),
    textTransform: "capitalize",
  },
  
  //not found and retry
  not_found_wrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: normalize(20),
  },
  not_found_text: {
    color: "#696969",
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.bold,
    textAlign: "center",
  },
  retry_btn: {
    backgroundColor: "#1A4DA1",
    paddingHorizontal: normalize(25),
    paddingVertical: normalizeVertical(10),
    borderRadius: normalize(6),
    marginTop: normalizeVertical(15),
  },
  retry_btn_text: {
    color: "white",
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.bold,
  },
});

export default styles;
