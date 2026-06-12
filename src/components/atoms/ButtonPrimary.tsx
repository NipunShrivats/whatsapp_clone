import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { moderateScale, verticalScale } from "react-native-size-matters";

interface ButtonPrimaryProps {
  title: string;
  onPress: () => void;
}
const ButtonPrimary: React.FC<ButtonPrimaryProps> = ({ title, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.button_container}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Text style={styles.button_text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button_container: {
    backgroundColor: "#00A884",
    width: "100%",
    paddingVertical: verticalScale(10),
    display: "flex",
    alignItems: "center",
    color: "white",
    borderRadius: moderateScale(5),
  },
  button_text: {
    textTransform: "uppercase",
    color: "white",
    fontSize: moderateScale(14),
  },
});
export default ButtonPrimary;
