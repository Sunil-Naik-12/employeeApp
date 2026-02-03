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
import { confirmUpdate } from "../utils/confirmUpdate";

type Props = NativeStackScreenProps<RootStackParamList, "EditEmployee">;

export default function EditEmployeeScreen({ navigation, route }: Props) {
  const { employee, onUpdate } = route.params;

  const [name, setName] = useState(employee.name);
  const [role, setRole] = useState(employee.role);
  const [department, setDepartment] = useState(employee.department);
  const [telephone, setTelephone] = useState(employee.telephone);
  const [email, setEmail] = useState(employee.email);



  const handleUpdate = () => {
  if (!name || !role || !department || !telephone ||!email) {
    showAlert("Error", "Please fill all fields");
    return;
  }

  if (telephone.length < 10) {
    showAlert("Error", "Please enter a valid telephone number");
    return;
  }

  if (!email.trim()) {
    showAlert("Error", "Email is required");
    return;
  }

  const updatedEmployee = {
    ...employee,
    name,
    role,
    department,
    telephone,
    email,
  };

  // ✅ ASK FOR CONFIRMATION FIRST
  confirmUpdate(
    "Update Employee",
    "Are you sure you want to update this employee?",
    () => {
      onUpdate(updatedEmployee);
      showAlert("Updated", "Employee updated successfully");
      navigation.goBack();
    }
  );
};


  return (
    <LinearGradient
      colors={["#89CFF0", "#B2EBF2"]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Text style={styles.title}>Edit Employee</Text>

      <View style={styles.inputBubble}>
        <TextInput
          placeholder="Employee Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
      </View>

      <View style={styles.inputBubble}>
        <TextInput
          placeholder="Role"
          value={role}
          onChangeText={setRole}
          style={styles.input}
        />
      </View>

      <View style={styles.inputBubble}>
        <TextInput
          placeholder="Department"
          value={department}
          onChangeText={setDepartment}
          style={styles.input}
        />
      </View>
      <View style={styles.inputBubble}>
  <TextInput
  placeholder="Telephone"
  keyboardType="phone-pad"
  value={telephone}
  onChangeText={(text) => {
    const digitsOnly = text.replace(/[^0-9]/g, "");
    setTelephone(digitsOnly);
  }}
  style={styles.input}
/>

</View>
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



      <TouchableOpacity style={{ marginTop: 20 }} onPress={handleUpdate}>
        <LinearGradient
          colors={[COLORS.primary, COLORS.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Update Employee</Text>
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
    paddingHorizontal: 20,
    paddingVertical: 12,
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
