import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const AuthPage = () => {
  return (
    <View>
      <Text>AuthPage</Text>
      <Link href={"/login"}>Login</Link>
    </View>
  );
};

export default AuthPage;
