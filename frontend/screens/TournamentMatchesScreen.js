import { useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";

import { useSelector, useDispatch } from "react-redux";
import { useFocusEffect } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialIcons";

import {
  setTournamentId,
  setTournamentName,
  resetMatchState,
} from "../redux/matchSlice.js";

import { openModal } from "../redux/modalSlice.js";

import { useGetTournamentDetailsQuery } from "../services/tournamentApi.js";

import LoadingSpinner from "../components/LoadingSpinner.js";
import MatchCard from "../components/MatchCard.js";
import ScrollingText from "../components/ScrollingText.js";
import TournamentEndedModal from "../components/TournamentEndedModal.js";

import { normalize } from "../utils/responsive.js";
import { useHideTabBar } from "../utils/useHideTabBar.js";

import styles from "../styles/matchesStyles.js";

const TournamentMatchesScreen = ({ navigation, route }) => {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  const tournamentId = route.params?.tournamentId;
  const tournamentName = route.params?.tournamentName;

  const { data, isLoading } = useGetTournamentDetailsQuery(tournamentId);

  const tournamentDetails = data?.data || null;
  const matches = tournamentDetails?.matches || [];

  useHideTabBar(navigation, true);

  useFocusEffect(
    useCallback(() => {
      dispatch(resetMatchState());
    }, [dispatch]),
  );

  const handleCreateMatch = () => {
    if (tournamentDetails?.status !== "ongoing") {
      dispatch(
        openModal({
          type: "tournamentEnded",
          payload: { tournamentDetails },
        }),
      );

      return;
    }

    dispatch(setTournamentId(tournamentId));
    dispatch(setTournamentName(tournamentName));

    navigation.navigate("select-teams");
  };

  const handleNavigate = (match) => {
    const isMatchCreator = String(match.createdBy) === String(user?._id);

    if (
      match.matchStatus === "completed" ||
      match.matchStatus === "abandoned" ||
      !isMatchCreator
    ) {
      navigation.navigate("match-scorecard", {
        matchId: match._id,
      });

      return;
    }

    dispatch(
      openModal({
        type: "matchAction",
        payload: {
          match,
          tournamentId,
          tournamentName,
        },
      }),
    );
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.wrapper}>
        <View style={styles.tournament_header}>
          <TouchableOpacity
            style={styles.back_btn}
            activeOpacity={0.8}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-back" style={styles.back_arrow_icon} />
          </TouchableOpacity>

          <ScrollingText
            text={tournamentName}
            style={styles.tournament_label}
            fitWidth="85%"
          />
        </View>

        <View style={styles.section_wrapper}>
          <TouchableOpacity
            style={styles.create_new_match_btn}
            activeOpacity={0.85}
            onPress={handleCreateMatch}
          >
            <Text style={styles.create_new_match_btn_text}>
              Create New Match
            </Text>
          </TouchableOpacity>
        </View>

        {isLoading ? (
          <View style={styles.tournament_matches_screen_spinner_wrapper}>
            <LoadingSpinner />
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.matches_scroll_content}
          >
            <View style={styles.matches_wrapper}>
              {matches.length > 0 ? (
                matches.map((match) => (
                  <MatchCard
                    key={match._id}
                    match={match}
                    onPress={() => handleNavigate(match)}
                  />
                ))
              ) : (
                <View style={styles.not_found_wrapper}>
                  <Text style={styles.not_found_text}>No match found</Text>
                </View>
              )}
            </View>
          </ScrollView>
        )}

        <TournamentEndedModal />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default TournamentMatchesScreen;
