import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import ChatBubble from "./ChatBubble";
import db from "./database/dbSetup";

export default function ChatScreen({ route }) {
  const { user, chatPartner } = route.params;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const aiReplies = [
    "That’s cosmic! 🌌",
    "Tell me more about that 🌠",
    "I can feel the energy of the universe ✨",
    "Wow, that’s stellar 🚀",
    "You’re shining bright today 💫",
    "Sounds out of this world 🌍",
    "I’m orbiting around your ideas 🪐",
    "Amazing thought! 🌙",
    "Oki😒",
  ];

  const getAIResponse = () => aiReplies[Math.floor(Math.random() * aiReplies.length)];

  const loadMessages = async () => {
    const result = await db.getAllAsync(
      `SELECT * FROM messages 
       WHERE (sender = ? AND receiver = ?) OR (sender = ? AND receiver = ?)
       ORDER BY id DESC`,
      [user.email, chatPartner.email, chatPartner.email, user.email]
    );
    setMessages(result);
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMsg = {
      sender: user.email,
      receiver: chatPartner.email,
      text: input,
    };

    await db.runAsync(
      "INSERT INTO messages (sender, receiver, text) VALUES (?, ?, ?)",
      [newMsg.sender, newMsg.receiver, newMsg.text]
    );

    setMessages((prev) => [{ ...newMsg, id: Date.now() }, ...prev]);
    setInput("");

    setTimeout(async () => {
      const botReply = {
        sender: chatPartner.email,
        receiver: user.email,
        text: getAIResponse(),
      };

      await db.runAsync(
        "INSERT INTO messages (sender, receiver, text) VALUES (?, ?, ?)",
        [botReply.sender, botReply.receiver, botReply.text]
      );

      setMessages((prev) => [{ ...botReply, id: Date.now() }, ...prev]);
    }, 1000);
  };

  return (
    <LinearGradient colors={["#0f0c29", "#302b63", "#24243e"]} style={{ flex: 1 }}>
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
                  ? require("./assets/me.jpeg")
                  : require("./assets/gege.jpeg")
              }
            />
          )}
          inverted
          contentContainerStyle={{ padding: 10 }}
        />

        <View
          style={{
            flexDirection: "row",
            padding: 10,
            borderTopWidth: 1,
            borderColor: "#5a5a8c",
            backgroundColor: "rgba(255,255,255,0.05)",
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
    </LinearGradient>
  );
}