import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { closeModal } from "../redux/modalSlice.js";
import { showToast } from "../redux/toastSlice.js";
import ExtraDimensions from "react-native-extra-dimensions-android";
import Modal from "react-native-modal";
import { normalize, normalizeVertical } from "../utils/responsive.js";

const MatchActionModal = ({ handleMatchAction }) => {
  const [selected, setSelected] = useState("resume");

  const { activeModal, payload } = useSelector((state) => state.modal);

  const dispatch = useDispatch();

  const deviceWidth = Dimensions.get("window").width;

  const deviceHeight =
    Platform.OS === "ios"
      ? Dimensions.get("window").height
      : ExtraDimensions.get("REAL_WINDOW_HEIGHT");

  const handleCloseModal = () => {
    dispatch(closeModal());
    setSelected("resume");
  };

  const handleConfirmModal = () => {
    handleMatchAction(selected, payload);
    handleCloseModal();
  };

  const options = [
    { label: "Resume Scoring", value: "resume" },
    { label: "View Full Scorecard", value: "scorecard" },
  ];

  return (
    <Modal
      isVisible={activeModal === "matchAction"}
      deviceWidth={deviceWidth}
      deviceHeight={deviceHeight}
      backdropOpacity={0.5}
      animationInTiming={300}
      animationOutTiming={300}
      onBackdropPress={handleCloseModal}
      onBackButtonPress={handleCloseModal}      backdropTransitionOutTiming={0}
      coverScreen={true}
      statusBarTranslucent={true}
      style={styles.modal_wrapper}
    >
      <View style={styles.modal_container}>
        <Text style={styles.modal_title}>Select Action</Text>

        <View style={styles.modal_content}>
          {options.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={styles.option_wrapper}
              onPress={() => setSelected(option.value)}
              activeOpacity={0.7}
            >
              <View style={styles.radio_outer}>
                {selected === option.value && (
                  <View style={styles.radio_inner} />
                )}
              </View>

              <Text style={styles.option_text}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.modal_btn_wrapper}>
          <TouchableOpacity
            style={styles.cancel_button}
            onPress={handleCloseModal}
          >
            <Text style={styles.cancel_button_text}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.ok_button}
            onPress={handleConfirmModal}
          >
            <Text style={styles.ok_button_text}>OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal_wrapper: {
    flex: 1,
    position: "relative",
    margin: 0,
  },
  modal_container: {
    width: "100%",
    height: normalizeVertical(250),
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "white",
    borderTopLeftRadius: normalize(25),
    borderTopRightRadius: normalize(25),
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    elevation: 1,
  },
  modal_title: {
    paddingTop: normalizeVertical(20),
    fontSize: normalize(22),
    fontFamily: "robotoBold",
  },
  modal_content: {
    width: "100%",
    paddingHorizontal: normalize(25),
    gap: normalizeVertical(12),
  },
  option_wrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: normalize(12),
    paddingVertical: normalizeVertical(8),
  },
  radio_outer: {
    width: normalize(21),
    height: normalize(21),
    borderRadius: normalize(12),
    borderWidth: 2,
    borderColor: "#14B492",
    alignItems: "center",
    justifyContent: "center",
  },
  radio_inner: {
    width: normalize(11),
    height: normalize(11),
    borderRadius: normalize(6),
    backgroundColor: "#14B492",
  },
  option_text: {
    fontSize: normalize(17),
    color: "#474646",
    fontFamily: "robotoMedium",
  },
  modal_btn_wrapper: {
    flexDirection: "row",
    alignContent: "center",
  },
  cancel_button: {
    width: "50%",
    height: normalizeVertical(60),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    marginTop: normalizeVertical(20),
  },
  ok_button: {
    width: "50%",
    height: normalizeVertical(60),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#14B492",
    marginTop: normalizeVertical(20),
  },
  cancel_button_text: {
    color: "black",
    fontSize: normalize(17),
    fontFamily: "robotoBold",
    textTransform: "uppercase",
  },
  ok_button_text: {
    color: "white",
    fontSize: normalize(17),
    fontFamily: "robotoBold",
    textTransform: "uppercase",
  },
});

export default MatchActionModal;
