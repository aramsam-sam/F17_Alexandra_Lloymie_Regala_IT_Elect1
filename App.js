import ChatBox from './ChatBox'
import CommentSection from './CommentSection'
import ChatScreen from './ChatScreen'
import Database from './Database'

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { setupDatabase } from "./database/dbSetup";
import Login from "./Auth/Login";
import SignUp from "./Auth/SignUp";
import UserList from "./Auth/UserList";
import Profile from "./Auth/Profile";

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    setupDatabase();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Signup" component={SignUp} />
        <Stack.Screen
          name="UserList"
          component={UserList}
          options={{ title: "Messenger" }}
        />
        <Stack.Screen
          name="Chat"
          component={ChatScreen}
          options={({ route }) => ({
            title: route.params.chatPartner
              ? route.params.chatPartner.name
              : "Chat",
          })}
        />
        <Stack.Screen name="Profile" component={Profile} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}