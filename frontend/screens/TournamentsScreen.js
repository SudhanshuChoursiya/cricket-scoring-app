
import moment from "moment";

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { useGetAllTournamentsQuery } from "../services/tournamentApi.js";

import LoadingSpinner from "../components/LoadingSpinner.js";

import styles from "../styles/tournamentsStyles.js";

const TournamentsScreen = ({ navigation }) => {
  const { data, isLoading } = useGetAllTournamentsQuery();

  const tournaments = data?.data || [];

  const handleNavigate = (tournament) => {
    navigation.navigate("tournament-matches", {
      tournamentName: tournament.name,
      tournamentId: tournament._id,
    });
  };

  const handleCreateTournament = () => {
    navigation.navigate("create-tournament");
  };

  const formatDate = (date) => {
    if (!date || !moment(date).isValid()) return "";

    return moment(date).format("DD MMM YYYY");
  };

  const getTournamentStatus = (status) => {
    if (status === "completed") return "Completed";
    if (status === "ongoing") return "Ongoing";

    return "Upcoming";
  };

  const getTournamentStatusStyle = (status) => {
    if (status === "completed") return styles.bg_green;
    if (status === "ongoing") return styles.bg_red;

    return styles.bg_orange;
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.section_wrapper}>
        <TouchableOpacity
          style={styles.create_new_tournament_btn}
          activeOpacity={0.85}
          onPress={handleCreateTournament}
        >
          <Text style={styles.create_new_tournament_btn_text}>
            Create New Tournament
          </Text>
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <View style={styles.tournament_screen_spinner_wrapper}>
          <LoadingSpinner />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.tournaments_scroll_content}
        >
          <View style={styles.tournaments_wrapper}>
            {tournaments.length > 0 ? (
              tournaments.map((tournament) => {
                const location = [
                  tournament.location?.ground,
                  tournament.location?.city,
                ]
                  .filter(Boolean)
                  .join(", ");

                const startDate = formatDate(tournament.startDate);
                const endDate = formatDate(tournament.endDate);

                return (
                  <TouchableOpacity
                    style={styles.tournament_card}
                    key={tournament._id}
                    
                    onPress={() => handleNavigate(tournament)}
                  >
                    <View style={styles.tournament_card_header}>
                      <Text
                        style={styles.tournament_location}
                        numberOfLines={1}
                      >
                        {location}
                      </Text>

                      <View
                        style={[
                          styles.tournament_status_wrapper,
                          getTournamentStatusStyle(tournament.status),
                        ]}
                      >
                        <Text style={styles.tournament_status}>
                          {getTournamentStatus(tournament.status)}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.tournament_divider} />

                    <Text
                      style={styles.tournament_name}
                      numberOfLines={2}
                    >
                      {tournament.name}
                    </Text>

                    <View style={styles.tournament_divider} />

                    <Text style={styles.tournament_date}>
                      {startDate}
                      {startDate && endDate ? "  To  " : ""}
                      {endDate}
                    </Text>
                  </TouchableOpacity>
                );
              })
            ) : (
              <View style={styles.not_found_wrapper}>
                <Text style={styles.not_found_text}>
                  No Tournament found
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      )}
    </View>
  );
};

export default TournamentsScreen;
