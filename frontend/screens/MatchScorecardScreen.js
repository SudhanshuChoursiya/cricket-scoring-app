import { useState, useEffect } from "react";
import { View, ScrollView, RefreshControl } from "react-native";
import styles from "../styles/matchScorecardStyles.js";
import ScorecardHeader from "../components/ScorecardHeader.js";
import ScorecardError from "../components/ScorecardError.js";
import MatchInfo from "../components/MatchInfo.js";
import MatchStatus from "../components/MatchStatus.js";
import LoadingSpinner from "../components/LoadingSpinner.js";
import ScorecardInnings from "../components/ScorecardInnings.js";
import ManOfTheMatch from "../components/ManOfTheMatch.js";
import { useGetMatchDetailsQuery } from "../services/matchApi.js";
import { formatTeamName } from "../utils/textUtils.js";
import { useHideTabBar } from "../utils/useHideTabBar.js";

const MatchScorecardScreen = ({ navigation, route }) => {
  const { matchId } = route.params || {};

  const [isScreenFocused, setIsScreenFocused] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [expandedInnings, setExpandedInnings] = useState([]);
  const [isInitialInningReady, setIsInitialInningReady] = useState(false);

  useHideTabBar(navigation, isScreenFocused);

  const { data, isLoading, isError, refetch } = useGetMatchDetailsQuery(
    matchId,
    {
      skip: !matchId,
    },
  );

  const matchDetails = data?.data || null;

  const teamAShortName = formatTeamName(matchDetails?.teamA?.name || "Team A");

  const teamBShortName = formatTeamName(matchDetails?.teamB?.name || "Team B");

  const headerText = `${teamAShortName} Vs ${teamBShortName} Scorecard`;

  useEffect(() => {
    setIsScreenFocused(true);
    return () => setIsScreenFocused(false);
  }, []);

  useEffect(() => {
    if (!matchDetails) return;

    let activeInning;

    if (matchDetails.isSuperOver) {
      activeInning =
        matchDetails.superOver?.currentInning === 2
          ? "super-over-inning-2"
          : "super-over-inning-1";
    } else {
      activeInning =
        matchDetails.isSecondInningStarted && matchDetails.currentInning === 2
          ? "inning-2"
          : "inning-1";
    }

    setExpandedInnings([activeInning]);
    setIsInitialInningReady(true);
  }, [
    matchDetails?.currentInning,
    matchDetails?.isSecondInningStarted,
    matchDetails?.isSuperOver,
    matchDetails?.superOver?.currentInning,
  ]);

  const handleRefresh = async () => {
    if (isRefreshing) return;

    setIsRefreshing(true);

    try {
      await refetch().unwrap();
    } catch (error) {
      console.log("Refresh error:", error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleToggleInning = (inningId) => {
    setExpandedInnings((previous) =>
      previous.includes(inningId)
        ? previous.filter((id) => id !== inningId)
        : [...previous, inningId],
    );
  };

  if (isLoading || (matchDetails && !isInitialInningReady)) {
    return (
      <View style={styles.wrapper}>
        <LoadingSpinner />
      </View>
    );
  }

  if (isError || !matchDetails) {
    return (
      <View style={styles.wrapper}>
        <ScorecardHeader title={headerText} navigation={navigation} />

        <ScorecardError onRetry={handleRefresh} />
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <ScorecardHeader title={headerText} navigation={navigation} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={["#1A4DA1"]}
            progressBackgroundColor="#FFFFFF"
          />
        }
        contentContainerStyle={styles.scroll_content}
      >
        {/* Match Status */}
        <View style={styles.match_status_wrapper}>
          <MatchStatus matchDetails={matchDetails} />
        </View>

        {/* Scorecard Innings*/}
        <ScorecardInnings
          matchDetails={matchDetails}
          expandedInnings={expandedInnings}
          handleToggleInning={handleToggleInning}
        />

        {/* Man of the Match */}
        {matchDetails?.manOfTheMatch?.playerName && (
          <ManOfTheMatch
            matchDetails={matchDetails}
          />
        )}

        {/* Match Information */}
        <MatchInfo matchDetails={matchDetails} />
      </ScrollView>
    </View>
  );
};

export default MatchScorecardScreen;
