import { useState, useEffect, useCallback } from "react";
import {
  StyleSheet,
  View,
  Keyboard,
  TouchableWithoutFeedback,
  BackHandler,
} from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import Header from "../components/Header.js";
import MatchesScreen from "./MatchesScreen.js";
import TournamentsScreen from "./TournamentsScreen.js";
import MatchActionModal from "../components/MatchActionModal.js";

import { normalize, normalizeVertical } from "../utils/responsive.js";

const TopTab = createMaterialTopTabNavigator();

const HomeTopTabs = ({ setActiveTab }) => {
  return (
    <TopTab.Navigator
      screenOptions={{
        tabBarStyle: { backgroundColor: "#E21F26" },
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "#d9b0ac",
        tabBarIndicatorStyle: {
          backgroundColor: "#FFBC01",
          height: normalizeVertical(6),
        },
        tabBarLabelStyle: {
          fontSize: normalize(17),
          fontFamily: "ubuntuMedium",
        },
      }}
    >
      <TopTab.Screen
        name="matches"
        component={MatchesScreen}
        listeners={{
          focus: () => setActiveTab("matches"),
        }}
      />
      <TopTab.Screen
        name="tournaments"
        component={TournamentsScreen}
        listeners={{
          focus: () => setActiveTab("tournaments"),
        }}
      />
    </TopTab.Navigator>
  );
};

const HomeScreen = () => {
  const [isScreenFocused, setIsScreenFocused] = useState(false);
  const [activeTab, setActiveTab] = useState("matches");
  const navigation = useNavigation();

  useEffect(() => {
    setIsScreenFocused(true);
    return () => setIsScreenFocused(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        BackHandler.exitApp();
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress,
      );

      return () => backHandler.remove();
    }, [isScreenFocused]),
  );

  const handleResumeScoring = (match, payload) => {
  const resetRoutes = payload?.tournamentId
    ? [
        {
          name: "home-screen",
          state: {
            routes: [{ name: "tournaments" }],
          },
        },
        {
          name: "tournament-matches",
          params: {
            tournamentId: payload.tournamentId,
            tournamentName: payload.tournamentName,
          },
        },
      ]
    : [{ name: "home-screen" }];

  if (match.matchStatus === "no toss") {
    resetRoutes.push({
      name: "toss-screen",
      params: { matchId: match._id },
    });
  } else if (match.matchStatus === "toss happend") {
    resetRoutes.push({
      name: "initial-players-assign-screen",
      params: { matchId: match._id },
    });
  } else if (match.isOverChangePending) {
    resetRoutes.push(
      {
        name: "manage-scoreboard",
        params: { matchId: match._id },
      },
      {
        name: "select-new-bowler",
        params: { matchId: match._id },
      },
    );
  } else if (match.isSelectNewBatsmanPending) {
    resetRoutes.push(
      {
        name: "manage-scoreboard",
        params: { matchId: match._id },
      },
      {
        name: "select-new-batsman",
        params: { matchId: match._id },
      },
    );
  } else if (match.isInningChangePending) {
    resetRoutes.push({
      name: "initial-players-assign-screen",
      params: { matchId: match._id },
    });
  } else {
    resetRoutes.push({
      name: "manage-scoreboard",
      params: { matchId: match._id },
    });
  }

  navigation.reset({
    index: resetRoutes.length - 1,
    routes: resetRoutes,
  });
};
  
  const handleMatchAction = (action, payload) => {
  const match = payload?.match;

  if (!match) return;

  if (action === "resume") {
    handleResumeScoring(match, payload);
  } else if (action === "scorecard") {
    navigation.navigate("match-scorecard", {
      matchId: match._id,
    });
  }
};

  return (
    <View style={styles.wrapper}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <Header activeTab={activeTab} />
      </TouchableWithoutFeedback>

      <View style={styles.topTabsWrapper}>
        <HomeTopTabs setActiveTab={setActiveTab} />
      </View>
      <MatchActionModal handleMatchAction={handleMatchAction} />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#F2F2F2",
  },
  topTabsWrapper: {
    flex: 1,
  },
});

export default HomeScreen;
