import React from "react";
import { View, Text, Image } from "react-native";

export default function ChatBubble({ text, isMe, avatar }) {
  return (
    <View
      style={{
        flexDirection: isMe ? "row-reverse" : "row",
        alignItems: "flex-end",
        marginVertical: 6,
      }}
    >
      {/* Avatar */}
      <Image
        source={avatar}
        style={{
          width: 45,
          height: 45,
          borderRadius: 22.5,
          marginHorizontal: 6,
          borderWidth: 1,
          borderColor: "#7b2ff7",
        }}
      />

      {/* Message Bubble */}
      <View
        style={{
          backgroundColor: isMe ? "rgba(123,47,247,0.9)" : "rgba(30,30,60,0.9)",
          paddingVertical: 10,
          paddingHorizontal: 14,
          borderRadius: 18,
          maxWidth: "70%",
          alignSelf: isMe ? "flex-end" : "flex-start",
          borderTopRightRadius: isMe ? 4 : 18,
          borderTopLeftRadius: isMe ? 18 : 4,
          shadowColor: "#7b2ff7",
          shadowOpacity: 0.4,
          shadowRadius: 6,
        }}
      >
        <Text style={{ color: isMe ? "#fff" : "#f1f1f1", fontSize: 15 }}>{text}</Text>
      </View>
    </View>
  );
}