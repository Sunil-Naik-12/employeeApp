import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { confirmDelete } from "../utils/confirmDelete";
import { showAlert } from "../utils/showAlert";

type Props = NativeStackScreenProps<RootStackParamList, "EmployeeList">;

export type Employee = {
  id: string;
  name: string;
  role: string;
  department: string;
  telephone: string;
  email: string; // ✅ ADD THIS
};



export default function EmployeeListScreen({ navigation }: Props) {
  const [employees, setEmployees] = useState<Employee[]>([]);

  // Load employees on mount
  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const saved = await AsyncStorage.getItem("EMPLOYEE_LIST");
        if (saved) setEmployees(JSON.parse(saved));
      } catch (e) {
        console.log("Error loading employees:", e);
      }
    };
    loadEmployees();
  }, []);

  // Save employees to AsyncStorage
  const saveEmployees = async (list: Employee[]) => {
    try {
      await AsyncStorage.setItem("EMPLOYEE_LIST", JSON.stringify(list));
    } catch (e) {
      console.log("Error saving employees:", e);
    }
  };

  const handleDelete = (id: string) => {
  confirmDelete(
    "Delete Employee",
    "Are you sure you want to delete this employee?",
    () => {
      const updatedList = employees.filter(emp => emp.id !== id);
      setEmployees(updatedList);
      saveEmployees(updatedList);

      showAlert("Deleted", "Employee deleted successfully");
    }
  );
};

  const renderItem = ({ item }: { item: Employee }) => (
    <View style={styles.card}>
      <View>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.role}>{item.role}</Text>
        <Text style={styles.department}>{item.department}</Text>
        <Text style={styles.department}>📞 {item.telephone}</Text>
        <Text style={styles.department}>✉️ {item.email}</Text>


      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() =>
            navigation.navigate("EditEmployee", {
              employee: item,
              onUpdate: (updatedEmployee: Employee) => {
                const updatedList = employees.map(emp =>
                  emp.id === updatedEmployee.id ? updatedEmployee : emp
                );
                setEmployees(updatedList);
                saveEmployees(updatedList);
                // showAlert("Updated", "Employee updated successfully");

              },
            })
          }
        >
          <Ionicons name="pencil-outline" size={22} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => handleDelete(item.id)}
        >
          <Ionicons name="trash-outline" size={22} color="#ff3b30" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <LinearGradient
      colors={["#89CFF0", "#B2EBF2"]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {employees.length === 0 && (
        <Text style={styles.emptyText}>No employees added yet</Text>
      )}

      <FlatList
        data={employees}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15, paddingBottom: 100 }}
      />

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() =>
          navigation.navigate("AddEmployee", {
            onAdd: (employee: Employee) => {
              const updatedList = [...employees, employee];
              setEmployees(updatedList);
              saveEmployees(updatedList);

              showAlert("Success", "Employee added successfully");
            },
          })
        }
      >
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  role: {
    fontSize: 14,
    color: "#555",
  },
  department: {
    fontSize: 13,
    color: "#888",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconButton: {
    padding: 8,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#333",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
});
