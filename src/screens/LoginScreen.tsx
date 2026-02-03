import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Alert, Platform } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { LinearGradient } from "expo-linear-gradient";
import COLORS from "../constants/colors";
import { showAlert } from "../utils/showAlert";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const handleLogin = async () => {
  try {
    const storedUser = await AsyncStorage.getItem("USER_DATA");

    if (!storedUser) {
      showAlert("Error", "No account found. Please sign up first.");
      return;
    }

    const { email: savedEmail, password: savedPassword } =
      JSON.parse(storedUser);

    if (email !== savedEmail || password !== savedPassword) {
      showAlert("Error", "Invalid email or password");
      return;
    }

    // ✅ SUCCESS CONFIRMATION (THIS WORKS 100%)
    if (Platform.OS === "web") {
      window.alert("Login successful 🎉");
      navigation.replace("EmployeeList");
    } else {
      Alert.alert(
        "Success 🎉",
        "Login successful",
        [
          {
            text: "OK",
            onPress: () => navigation.replace("EmployeeList"),
          },
        ],
        { cancelable: false }
      );
    }

  } catch {
    showAlert("Error", "Something went wrong. Please try again.");
  }
};


  const isDisabled = !email || !password;

  return (
    <LinearGradient
      colors={[COLORS.primary, COLORS.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {/* Logo */}
      <LinearGradient
        colors={["#FFC1E3", "#8FFFEF"]}
        style={styles.logo}
      >
        <Text style={styles.logoText}>✨</Text>
      </LinearGradient>

      <Text style={styles.title}>Login</Text>

      {/* Email */}
      <View style={[styles.bubbleInput, { backgroundColor: "#FFDEE9" }]}>
        <TextInput
          placeholder="Email"
          placeholderTextColor="#666"
          style={styles.input}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setErrors((prev: any) => ({ ...prev, email: "" }));
          }}
        />
      </View>
      {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

      {/* Password */}
      <View style={[styles.bubbleInput, { backgroundColor: "#B5FFFC" }]}>
        <TextInput
          placeholder="Password"
          placeholderTextColor="#666"
          style={[styles.input, { flex: 1 }]}
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setErrors((prev: any) => ({ ...prev, password: "" }));
          }}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Text style={styles.eye}>{showPassword ? "🙈" : "👁️"}</Text>
        </TouchableOpacity>
      </View>
      {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

      {/* Login Button */}
      <TouchableOpacity onPress={handleLogin} disabled={isDisabled}>
        {isDisabled ? (
          <View style={[styles.button, styles.buttonDisabled]}>
            <Text style={styles.buttonText}>LOGIN</Text>
          </View>
        ) : (
          <LinearGradient
            colors={[COLORS.primary, COLORS.secondary]}
            style={styles.button}
          >
            <Text style={styles.buttonText}>LOGIN</Text>
          </LinearGradient>
        )}
      </TouchableOpacity>

      {/* Signup */}
      <Text style={styles.signupText}>
        Don't have an account?{" "}
        <Text
          style={styles.signupLink}
          onPress={() => navigation.navigate("Signup")}
        >
          Sign up
        </Text>
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    alignItems: "center",
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  logoText: {
    fontSize: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
    color: "#fff",
  },
  bubbleInput: {
    flexDirection: "row",
    borderRadius: 30,
    padding: 15,
    marginBottom: 15,
  },
  input: {
    fontSize: 16,
    flex: 1,
  },
  eye: {
    fontSize: 18,
  },
  errorText: {
    color: "#FF4D4D",
    fontSize: 12,
  },
  button: {
    padding: 15,
    borderRadius: 30,
    marginTop: 20,
  },
  buttonDisabled: {
    backgroundColor: "#999",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
  signupText: {
    marginTop: 20,
    color: "#fff",
  },
  signupLink: {
    fontWeight: "bold",
  },
});
