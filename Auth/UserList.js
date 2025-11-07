import React, { useEffect, useState, useLayoutEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import db from "../database/dbSetup";

export default function UserList({ navigation, route }) {
  const { user } = route.params;
  const [users, setUsers] = useState([]);

  const ensureDefaultUser = async () => {
    const existing = await db.getAllAsync("SELECT * FROM users WHERE email = ?", [
      "george@gmail.com",
    ]);
    if (existing.length === 0) {
      await db.runAsync(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        ["George Canopy", "george@gmail.com", "1234"]
      );
    }
  };

  // 🪐 Load user list with last messages
  const loadUsers = async () => {
    try {
      await ensureDefaultUser();

      const result = await db.getAllAsync("SELECT * FROM users WHERE email != ?", [
        user.email,
      ]);

      const withLastMessage = await Promise.all(
        result.map(async (u) => {
          const lastMsg = await db.getAllAsync(
            `SELECT text FROM messages
             WHERE (sender = ? AND receiver = ?) OR (sender = ? AND receiver = ?)
             ORDER BY id DESC LIMIT 1`,
            [user.email, u.email, u.email, user.email]
          );
          return {
            ...u,
            lastMessage: lastMsg[0]?.text || "No messages yet 🌌",
          };
        })
      );
      setUsers(withLastMessage);
    } catch (e) {
      console.error("Error loading users:", e);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadUsers);
    return unsubscribe;
  }, [navigation]);

  // ☰ Header menu (Profile / Logout)
  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: "✨ Linkify Universe",
      headerStyle: { backgroundColor: "#0f0c29" },
      headerTintColor: "#fff",
      headerRight: () => (
        <TouchableOpacity
          onPress={() =>
            Alert.alert("Menu", "Choose an option", [
              {
                text: "Edit Profile",
                onPress: () => navigation.navigate("Profile", { user }),
              },
              {
                text: "Logout",
                style: "destructive",
                onPress: () => navigation.replace("Login"),
              },
              { text: "Cancel", style: "cancel" },
            ])
          }
        >
          <Text style={{ fontSize: 24, color: "#fff", marginRight: 10 }}>☰</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  return (
    <LinearGradient colors={["#0f0c29", "#302b63", "#24243e"]} style={styles.container}>
      <Text style={styles.header}>🌠 Connected Users</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.userRow}
            onPress={() => navigation.navigate("Chat", { user, chatPartner: item })}
          >
            <Image
              source={require("../assets/gege.jpeg")}
              style={styles.avatar}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.lastMsg} numberOfLines={1}>
                {item.lastMessage}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 40, color: "#ddd" }}>
            No other users yet 🌌
          </Text>
        }
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginVertical: 10,
    textShadowColor: "#a79fff",
    textShadowRadius: 10,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    marginVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 12,
    borderColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    shadowColor: "#a87fff",
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  avatar: { width: 55, height: 55, borderRadius: 27, marginRight: 12 },
  name: { fontSize: 17, fontWeight: "bold", color: "#fff" },
  lastMsg: { color: "#d0c9ff", fontSize: 14, marginTop: 3 },
});