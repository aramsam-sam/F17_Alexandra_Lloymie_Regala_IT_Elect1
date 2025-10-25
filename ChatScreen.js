import React, { useState } from "react";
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
import ChatBubble from "./ChatBubble";

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    { id: "1", text: "Hey 👋", sender: "bot" },
    { id: "2", text: "Hello, it's been a while!", sender: "me" },
    { id: "3", text: "Can we start over?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim().length === 0) return;

    const newMessage = { id: Date.now().toString(), text: input, sender: "me" };
    setMessages((prev) => [newMessage, ...prev]);
    setInput("");

    // Simulate a "bot" reply after 1 second
    setTimeout(() => {
      const botReply = {
        id: Date.now().toString(),
        text: "Sure 😄 Let's talk!",
        sender: "bot",
      };
      setMessages((prev) => [botReply, ...prev]);
    }, 1000);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      {/* KeyboardAvoidingView makes TextInput stay visible when keyboard appears */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ChatBubble
              text={item.text}
              isMe={item.sender === "me"}
              avatar={
                item.sender === "me"
                  ? require("./assets/me.jpeg") // 👤 your profile image
                  : require("./assets/gege.jpeg") // 🤖 bot profile image
              }
            />
          )}
          inverted
          contentContainerStyle={{ padding: 10 }}
        />

        {/* Message Input */}
        <View
          style={{
            flexDirection: "row",
            padding: 10,
            borderTopWidth: 1,
            borderColor: "#ddd",
            backgroundColor: "white",
          }}
        >
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type a message..."
            style={{
              flex: 1,
              borderWidth: 1,
              borderColor: "#ccc",
              borderRadius: 20,
              paddingHorizontal: 15,
              paddingVertical: 8,
            }}
          />
          <TouchableOpacity
            onPress={sendMessage}
            style={{
              marginLeft: 10,
              backgroundColor: "#0078fe",
              paddingHorizontal: 20,
              borderRadius: 20,
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "white", fontWeight: "bold" }}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}