import { Stack } from "expo-router";
import React from "react";

const AuthStack = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="login" />
      <Stack.Screen name="termsAndConditions" />
      <Stack.Screen name="verification" />
    </Stack>
  );
};

export default AuthStack;
