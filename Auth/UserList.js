import React, { useEffect, useState, useLayoutEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageBackground,
  Alert,
} from "react-native";
import db from "../database/dbSetup";

export default function UserList({ navigation, route }) {
  const { user } = route.params;
  const [users, setUsers] = useState([]);

  const ensureDefaultUser = async () => {
    const existing = await db.getAllAsync(
      "SELECT * FROM users WHERE email = ?",
      ["aki@gmail.com"]
    );
    if (existing.length === 0) {
      await db.runAsync(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        ["Aki Marie", "aki@gmail.com", "1234"]
      );
    }
  };

  const loadUsers = async () => {
    try {
      await ensureDefaultUser();
      const result = await db.getAllAsync(
        "SELECT * FROM users WHERE email != ?",
        [user.email]
      );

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
            lastMessage: lastMsg[0]?.text || "No messages yet",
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

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: "Linkify ✧",
      headerStyle: { backgroundColor: "#120033" },
      headerTintColor: "#fff",
      headerRight: () => (
        <TouchableOpacity
          onPress={() =>
            Alert.alert("Menu", "Choose an option", [
              { text: "Edit Profile", onPress: () => navigation.navigate("Profile", { user }) },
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
    <ImageBackground
      source={require("../assets/galaxy.png")} // <-- your galaxy image
      style={styles.container}
      resizeMode="fit"
    >
      <Text style={styles.header}>Connected Users</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.userRow}
            onPress={() => navigation.navigate("Chat", { user, chatPartner: item })}
          >
            <Image
              source={
                item.profilePhoto
                  ? { uri: item.profilePhoto }
                  : require("../assets/me.jpeg")
              }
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
          <Text style={{ textAlign: "center", marginTop: 40, color: "#d1d1f2" }}>
            No other users yet
          </Text>
        }
      />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginVertical: 10,
    textShadowColor: "#c178ff",
    textShadowRadius: 12,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    marginVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 14,
    borderColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    shadowColor: "#b17fff",
    shadowOpacity: 0.5,
    shadowRadius: 12,
  },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 14 },
  name: { fontSize: 17, fontWeight: "bold", color: "#fff" },
  lastMsg: { color: "#d0c9ff", fontSize: 14, marginTop: 2 },
});