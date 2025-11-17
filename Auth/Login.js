import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import db from "../database/dbSetup";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      if (!email || !password) {
        Alert.alert("Missing Fields", "Please enter your email and password");
        return;
      }

      const users = await db.getAllAsync(
        "SELECT * FROM users WHERE email = ? AND password = ?",
        [email.trim(), password.trim()]
      );

      if (users.length > 0) {
        const user = users[0];
        navigation.replace("UserList", { user });
      } else {
        Alert.alert("Invalid Login", "Incorrect email or password");
      }
    } catch (err) {
      console.error("Login error:", err);
      Alert.alert("Error", "Something went wrong");
    }
  };

  return (
    <LinearGradient
      colors={["#1B0034", "#2E006A", "#0A0A1A"]}
      style={{ flex: 1 }}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Image
            source={require("../assets/linkify.png")}
            style={styles.logoImage}
          />

          {/* ✨ Galaxy Title */}
          <Text style={styles.logo}>Linkify ✧</Text>
          <Text style={styles.subtitle}>
            Connecting stars, one message at a time
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#aaa"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            placeholderTextColor="#aaa"
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
            <Text style={styles.linkText}>
              Don’t have an account? Sign up
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingVertical: 60,
  },
  logoImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "rgba(140,80,255,0.7)",
  },
  logo: {
    fontSize: 38,
    fontWeight: "800",
    color: "#EDE4FF",
    marginBottom: 5,
    textShadowColor: "rgba(200,150,255,0.9)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: "#c9b8ff",
    marginBottom: 30,
    textAlign: "center",
    opacity: 0.9,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#7744FF",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 15,
    backgroundColor: "rgba(255,255,255,0.06)",
    color: "#fff",
  },
  button: {
    width: "100%",
    backgroundColor: "#8A2BE2",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#C299FF",
    shadowOpacity: 0.5,
    shadowRadius: 12,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 17,
  },
  linkText: {
    color: "#d2b8ff",
    marginTop: 20,
    fontSize: 14,
  },
});