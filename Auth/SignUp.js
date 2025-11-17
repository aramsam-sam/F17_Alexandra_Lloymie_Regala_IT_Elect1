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
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import db from "../database/dbSetup";

export default function SignUp({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);

  // 📸 Pick profile image
  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      base64: true,
      quality: 0.6,
    });
    if (!res.canceled) {
      setProfilePhoto("data:image/jpeg;base64," + res.assets[0].base64);
    }
  };

  // 🟣 Handle Sign Up
  const handleSignup = async () => {
    try {
      if (!name || !email || !password) {
        Alert.alert("Missing Fields", "Please fill in all fields");
        return;
      }

      await db.runAsync(
        "INSERT INTO users (name, email, password, profilePhoto) VALUES (?, ?, ?, ?)",
        [name.trim(), email.trim(), password.trim(), profilePhoto]
      );

      Alert.alert("Success", "Your star has joined the galaxy! 🌌");
      navigation.navigate("Login");
    } catch (err) {
      if (err.message.includes("UNIQUE constraint failed")) {
        Alert.alert("Duplicate Email", "This email is already registered");
      } else {
        console.error(err);
        Alert.alert("Error", "Something went wrong while signing up");
      }
    }
  };

  return (
    <LinearGradient
      colors={["#120033", "#2B0552", "#090016"]}
      style={{ flex: 1 }}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        <ScrollView contentContainerStyle={styles.container}>

          {/* Profile Photo Upload */}
          <Text style={styles.label}>Profile Photo</Text>
          <View style={{ alignItems: "center", marginBottom: 25 }}>
            <Image
              source={
                profilePhoto
                  ? { uri: profilePhoto }
                  : require("../assets/linkify.png")
              }
              style={styles.logoImage}
            />
            <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
              <Text style={styles.uploadText}>Choose Photo</Text>
            </TouchableOpacity>
          </View>

          {/* Full Name */}
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor="#c7b9ff"
            value={name}
            onChangeText={setName}
          />

          {/* Email */}
          <TextInput
            style={styles.input}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#c7b9ff"
            value={email}
            onChangeText={setEmail}
          />

          {/* Password */}
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            placeholderTextColor="#c7b9ff"
            value={password}
            onChangeText={setPassword}
          />

          {/* Sign Up Button */}
          <TouchableOpacity style={styles.button} onPress={handleSignup}>
            <LinearGradient
              colors={["#8A2BE2", "#B17FFF", "#5B2ABA"]}
              style={styles.buttonInner}
            >
              <Text style={styles.buttonText}>Sign Up</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Login Link */}
          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text style={styles.linkText}>
              Already have an account? Log in
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 70,
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingVertical: 50,
  },
  label: {
    color: "#c7b9ff",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    alignSelf: "flex-start",
  },
  logoImage: {
    width: 130,
    height: 130,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: "#C178FF",
    shadowColor: "#C178FF",
    shadowOpacity: 0.5,
    shadowRadius: 12,
  },
  uploadButton: {
    marginTop: 10,
    backgroundColor: "#7b2ff7",
    paddingVertical: 8,
    paddingHorizontal: 25,
    borderRadius: 25,
  },
  uploadText: {
    color: "#fff",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#6d4cc2",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 18,
    backgroundColor: "rgba(255,255,255,0.07)",
    color: "#fff",
  },
  button: {
    width: "100%",
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 10,
  },
  buttonInner: {
    paddingVertical: 13,
    alignItems: "center",
    borderRadius: 12,
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  linkText: {
    color: "#c7b9ff",
    marginTop: 20,
    fontSize: 14,
  },
  logo: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
    textShadowColor: "rgba(200,150,255,0.7)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#e4d5ff",
    marginBottom: 35,
  },
});