import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
} from "react-native";
import ChatBubble from "./ChatBubble";
import db from "./database/dbSetup";

export default function ChatScreen({ route }) {
  const { user, chatPartner } = route.params;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // 🪐 Load all messages between the two users
  const loadMessages = async () => {
    try {
      const result = await db.getAllAsync(
        `SELECT * FROM messages
         WHERE (sender = ? AND receiver = ?) OR (sender = ? AND receiver = ?)
         ORDER BY id DESC`,
        [user.email, chatPartner.email, chatPartner.email, user.email]
      );
      setMessages(result);
    } catch (err) {
      console.error("Load messages error:", err);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  // ✨ Send a message
  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMsg = {
      sender: user.email,
      receiver: chatPartner.email,
      text: input.trim(),
    };

    try {
      await db.runAsync(
        "INSERT INTO messages (sender, receiver, text) VALUES (?, ?, ?)",
        [newMsg.sender, newMsg.receiver, newMsg.text]
      );

      setMessages((prev) => [{ ...newMsg, id: Date.now() }, ...prev]);
      setInput("");
    } catch (err) {
      console.error("Send message error:", err);
    }
  };

  // 🌀 Auto-refresh every 1.5s
  useEffect(() => {
    const interval = setInterval(loadMessages, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <ImageBackground
      source={require("./assets/galaxy.png")} // <-- Galaxy background image
      style={{ flex: 1 }}
      resizeMode="fit"
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ChatBubble
              text={item.text}
              isMe={item.sender === user.email}
              avatar={
                item.sender === user.email
                  ? user.profilePhoto
                    ? { uri: user.profilePhoto }
                    : require("./assets/me.jpeg")
                  : chatPartner.profilePhoto
                  ? { uri: chatPartner.profilePhoto }
                  : require("./assets/me.jpeg")
              }
            />
          )}
          inverted
          contentContainerStyle={{ padding: 10, paddingBottom: 20 }}
        />

        {/* Input Section */}
        <View
          style={{
            flexDirection: "row",
            padding: 10,
            borderTopWidth: 1,
            borderColor: "#5a5a8c",
            backgroundColor: "rgba(0,0,0,0.3)", // semi-transparent overlay for readability
          }}
        >
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type a message..."
            placeholderTextColor="#ccc"
            style={{
              flex: 1,
              borderWidth: 1,
              borderColor: "#7b2ff7",
              borderRadius: 20,
              paddingHorizontal: 15,
              paddingVertical: 8,
              color: "#fff",
            }}
          />
          <TouchableOpacity
            onPress={sendMessage}
            style={{
              marginLeft: 10,
              backgroundColor: "#7b2ff7",
              paddingHorizontal: 20,
              borderRadius: 20,
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "bold" }}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}