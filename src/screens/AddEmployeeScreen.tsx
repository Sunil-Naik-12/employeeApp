import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { LinearGradient } from "expo-linear-gradient";
import COLORS from "../constants/colors";
import { showAlert } from "../utils/showAlert";
import { Picker } from "@react-native-picker/picker";

type Props = NativeStackScreenProps<RootStackParamList, "AddEmployee">;

// 🔹 Dropdown options
const ROLE_OPTIONS = [
  "Developer",
  "Designer",
  "Manager",
  "HR",
  "Tester",
];

const DEPARTMENT_OPTIONS = [
  "Engineering",
  "Human Resources",
  "Finance",
  "Marketing",
  "Operations",
];

export default function AddEmployeeScreen({ navigation, route }: Props) {
  const { onAdd } = route.params;

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");

  const handleAddEmployee = () => {
    if (!name || !role || !department || !telephone || !email) {
      showAlert("Error", "Please fill all fields");
      return;
    }

    if (telephone.length < 10) {
      showAlert("Error", "Please enter a valid telephone number");
      return;
    }

    const newEmployee = {
      id: Date.now().toString(),
      name,
      role,
      department,
      telephone,
      email,
    };

    onAdd(newEmployee);
    navigation.goBack();
  };

  return (
    <LinearGradient
      colors={["#89CFF0", "#B2EBF2"]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Text style={styles.title}>Add Employee</Text>

      {/* Name */}
      <View style={styles.inputBubble}>
        <TextInput
          placeholder="Employee Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
      </View>

      {/* Role Dropdown */}
      <View style={styles.inputBubble}>
        <Picker
          selectedValue={role}
          onValueChange={(value) => setRole(value)}
        >
          <Picker.Item label="Select Role" value="" />
          {ROLE_OPTIONS.map((r) => (
            <Picker.Item key={r} label={r} value={r} />
          ))}
        </Picker>
      </View>

      {/* Department Dropdown */}
      <View style={styles.inputBubble}>
        <Picker
          selectedValue={department}
          onValueChange={(value) => setDepartment(value)}
        >
          <Picker.Item label="Select Department" value="" />
          {DEPARTMENT_OPTIONS.map((d) => (
            <Picker.Item key={d} label={d} value={d} />
          ))}
        </Picker>
      </View>

      {/* Telephone */}
      <View style={styles.inputBubble}>
        <TextInput
          placeholder="Telephone"
          keyboardType="phone-pad"
          value={telephone}
          onChangeText={(text) =>
            setTelephone(text.replace(/[^0-9]/g, ""))
          }
          style={styles.input}
        />
      </View>

      {/* Email */}
      <View style={styles.inputBubble}>
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />
      </View>

      {/* Submit Button */}
      <TouchableOpacity style={{ marginTop: 20 }} onPress={handleAddEmployee}>
        <LinearGradient
          colors={[COLORS.primary, COLORS.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Add Employee</Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
    color: "#fff",
  },
  inputBubble: {
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 15,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  input: {
    fontSize: 16,
    color: "#333",
    paddingHorizontal: 10,
  },
  button: {
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
