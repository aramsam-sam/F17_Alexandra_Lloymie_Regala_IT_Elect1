import React, { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import db from "../database/dbSetup";

export default function Profile({ navigation, route }) {
  const { user } = route.params;
  const [name, setName] = useState(user.name);
  const [password, setPassword] = useState(user.password);
  const [profilePhoto, setProfilePhoto] = useState(user.profilePhoto);

  // 📸 Pick image
  const pickImage = async () => {
    let res = await ImagePicker.launchImageLibraryAsync({
      base64: true,
      quality: 0.6,
    });
    if (!res.canceled) {
      setProfilePhoto("data:image/jpeg;base64," + res.assets[0].base64);
    }
  };

  // 🟣 Update profile
  const handleUpdate = async () => {
    await db.runAsync(
      "UPDATE users SET name = ?, password = ?, profilePhoto = ? WHERE email = ?",
      [name, password, profilePhoto, user.email]
    );
    Alert.alert("Profile Updated", "Your profile was successfully updated!");
  };

  const handleLogout = () => navigation.replace("Login");

  return (
    <LinearGradient colors={["#120033", "#2B0552", "#090016"]} style={styles.container}>
      
      {/* Profile Photo */}
      <TouchableOpacity onPress={pickImage}>
        <Image
          source={
            profilePhoto
              ? { uri: profilePhoto }
              : require("../assets/me.jpeg")
          }
          style={styles.profileImage}
        />
      </TouchableOpacity>

      <Text style={styles.header}>👤 Your Star Profile</Text>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Full Name"
        placeholderTextColor="#c7b9ff"
      />

      <TextInput
        style={styles.input}
        value={user.email}
        editable={false}
        placeholder="Email"
        placeholderTextColor="#c7b9ff"
      />

      <TextInput
        style={styles.input}
        value={password}
        secureTextEntry
        onChangeText={setPassword}
        placeholder="Password"
        placeholderTextColor="#c7b9ff"
      />

      <TouchableOpacity style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Save Changes</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, justifyContent: "center", alignItems: "center" },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#C178FF",
    shadowColor: "#C178FF",
    shadowOpacity: 0.5,
    shadowRadius: 12,
  },
  header: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
    textShadowColor: "rgba(200,150,255,0.7)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#6d4cc2",
    backgroundColor: "rgba(255,255,255,0.07)",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    color: "#fff",
    marginBottom: 18,
  },
  button: {
    width: "100%",
    borderRadius: 12,
    backgroundColor: "#8A2BE2",
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#B17FFF",
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 17 },
  logoutButton: {
    marginTop: 25,
    width: "100%",
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  logoutText: { color: "#ff9a9a", fontWeight: "bold", fontSize: 16 },
});