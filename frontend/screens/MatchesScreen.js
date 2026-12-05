import { useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { useSelector, useDispatch } from "react-redux";
import { useFocusEffect } from "@react-navigation/native";

import { resetMatchState } from "../redux/matchSlice.js";
import { openModal } from "../redux/modalSlice.js";

import { useGetAllMatchesQuery } from "../services/matchApi";

import LoadingSpinner from "../components/LoadingSpinner.js";
import MatchCard from "../components/MatchCard.js";

import styles from "../styles/matchesStyles.js";

const MatchesScreen = ({ navigation }) => {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  const { data, isLoading } = useGetAllMatchesQuery();

  const matches = data?.data || [];

  useFocusEffect(
    useCallback(() => {
      dispatch(resetMatchState());
    }, [dispatch]),
  );

  const handleNavigate = (match) => {
    const isMatchCreator =
      String(match.createdBy) === String(user?._id);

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
        },
      }),
    );
  };

  const handleCreateMatch = () => {
    navigation.navigate("select-teams");
  };

  return (
    <View style={styles.wrapper}>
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
      <View style={styles.matches_screen_spinner_wrapper}>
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
                <Text style={styles.not_found_text}>
                  No match found
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      )}
    </View>
  );
};

export default MatchesScreen;