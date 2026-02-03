import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useSignupValidation } from "../hooks/useSignupValidation";
import { LinearGradient } from "expo-linear-gradient";
import COLORS from "../constants/colors";

type Props = NativeStackScreenProps<RootStackParamList, "Signup">;

export default function SignupScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<any>({});

  const {
    validateEmail,
    validatePassword,
    validateConfirmPassword,
    getPasswordStrength,
  } = useSignupValidation();

  const passwordStrength = getPasswordStrength(password);

  const handleSignup = async () => {
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    const confirmError = validateConfirmPassword(password, confirmPassword);

    if (emailError || passwordError || confirmError) {
      setErrors({
        email: emailError,
        password: passwordError,
        confirmPassword: confirmError,
      });
      return;
    }

    await AsyncStorage.setItem(
      "USER_DATA",
      JSON.stringify({ email, password })
    );

    // ✅ PLATFORM-SAFE SUCCESS ALERT
    if (Platform.OS === "web") {
      window.alert("Account created successfully 🎉");
      navigation.goBack();
    } else {
      Alert.alert(
        "Success 🎉",
        "Account created successfully",
        [
          {
            text: "OK",
            onPress: () => navigation.goBack(),
          },
        ],
        { cancelable: false }
      );
    }
  };

  const isDisabled = !email || !password || !confirmPassword;

  return (
    <LinearGradient
      colors={[COLORS.primary, COLORS.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Text style={styles.title}>Sign Up</Text>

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
            setErrors((p: any) => ({ ...p, email: "" }));
          }}
        />
      </View>
      {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

      {/* Password */}
      <View style={[styles.bubbleInput, { backgroundColor: "#FFDEE9" }]}>
        <TextInput
          placeholder="Password"
          placeholderTextColor="#666"
          style={[styles.input, { flex: 1 }]}
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setErrors((p: any) => ({ ...p, password: "" }));
          }}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Text style={styles.eye}>{showPassword ? "🙈" : "👁️"}</Text>
        </TouchableOpacity>
      </View>

      {password.length > 0 && (
        <Text
          style={[
            styles.strength,
            passwordStrength === "Weak"
              ? styles.weak
              : passwordStrength === "Medium"
              ? styles.medium
              : styles.strong,
          ]}
        >
          Strength: {passwordStrength}
        </Text>
      )}
      {errors.password && (
        <Text style={styles.errorText}>{errors.password}</Text>
      )}

      {/* Confirm Password */}
      <View style={[styles.bubbleInput, { backgroundColor: "#FFDEE9" }]}>
        <TextInput
          placeholder="Confirm Password"
          placeholderTextColor="#666"
          style={[styles.input, { flex: 1 }]}
          secureTextEntry={!showConfirmPassword}
          value={confirmPassword}
          onChangeText={(text) => {
            setConfirmPassword(text);
            setErrors((p: any) => ({ ...p, confirmPassword: "" }));
          }}
        />
        <TouchableOpacity
          onPress={() => setShowConfirmPassword(!showConfirmPassword)}
        >
          <Text style={styles.eye}>
            {showConfirmPassword ? "🙈" : "👁️"}
          </Text>
        </TouchableOpacity>
      </View>
      {errors.confirmPassword && (
        <Text style={styles.errorText}>{errors.confirmPassword}</Text>
      )}

      {/* Button */}
      <TouchableOpacity
        onPress={handleSignup}
        disabled={isDisabled}
        style={{ marginTop: 25 }}
      >
        {isDisabled ? (
          <View style={[styles.button, styles.buttonDisabled]}>
            <Text style={styles.buttonText}>SIGN UP</Text>
          </View>
        ) : (
          <LinearGradient
            colors={[COLORS.primary, COLORS.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>SIGN UP</Text>
          </LinearGradient>
        )}
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
    color: "#fff",
  },

  bubbleInput: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 30,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 15,
    // Floating effect
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },

  input: {
    color: "#333",
    fontSize: 16,
    flex: 1,
  },

  eye: {
    fontSize: 18,
    marginLeft: 10,
  },

  strength: {
    marginTop: 5,
    marginBottom: 10,
    fontSize: 12,
    color: "#fff",
    marginLeft: 10,
  },

  weak: { color: "#FF4D4D" },
  medium: { color: "#FFA500" },
  strong: { color: "#4BB543" },

  errorText: {
    color: "#FF4D4D",
    fontSize: 12,
    marginBottom: 5,
    marginLeft: 5,
  },

  button: {
    padding: 15,
    borderRadius: 30,
  },

  buttonDisabled: {
    backgroundColor: "#999",
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
