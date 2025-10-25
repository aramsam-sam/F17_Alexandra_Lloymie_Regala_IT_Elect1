import React from "react";
import { View, Text, Image } from "react-native";

export default function ChatBubble({ text, isMe, avatar }) {
  return (
    <View
      style={{
        flexDirection: isMe ? "row-reverse" : "row",
        alignItems: "flex-end",
        marginVertical: 5,
      }}
    >
      {/* Avatar */}
      <Image
        source={avatar}
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          marginHorizontal: 5,
        }}
      />

      {/* Message Bubble */}
      <View
        style={{
          backgroundColor: isMe ? "#0078fe" : "#e5e5ea",
          padding: 10,
          borderRadius: 15,
          maxWidth: "70%",
          alignSelf: isMe ? "flex-end" : "flex-start",
          borderTopRightRadius: isMe ? 0 : 15,
          borderTopLeftRadius: isMe ? 15 : 0,
        }}
      >
        <Text style={{ color: isMe ? "white" : "black" }}>{text}</Text>
      </View>
    </View>
  );
}