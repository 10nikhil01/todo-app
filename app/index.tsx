import { Todo } from "@/types/todo";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Define color constants to replace Tailwind classes
const colors = {
  gray900: "#111827",
  gray800: "#1f2937",
  gray700: "#374151",
  gray500: "#6b7280",
  gray400: "#9ca3af",
  white: "#ffffff",
  blue500: "#3b82f6",
  blue600: "#2563eb",
  green500: "#22c55e",
  red500: "#ef4444",
};

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");

  // Load todos from storage
  useEffect(() => {
    const loadTodos = async () => {
      const saved = await AsyncStorage.getItem("todos");
      if (saved) setTodos(JSON.parse(saved));
    };
    loadTodos();
  }, []);

  // Save todos whenever changed
  useEffect(() => {
    AsyncStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add Todo
  const addTodo = () => {
    if (!newTodo.trim()) return;
    const todo: Todo = {
      id: Date.now().toString(),
      name: newTodo.trim(),
      completed: false,
    };
    setTodos([todo, ...todos]);
    setNewTodo("");
  };

  // Toggle Done
  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  // Start editing
  const startEditing = (id: string, currentName: string) => {
    setEditingId(id);
    setEditingText(currentName);
  };

  // Save edit
  const saveEdit = (id: string) => {
    if (!editingText.trim()) return;
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, name: editingText.trim() } : todo
    );
    setTodos(updatedTodos);
    setEditingId(null);
    setEditingText("");
  };

  // Cancel edit
  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  // Delete Todo
  const deleteTodo = (id: string) => {
    setTodos(todos.filter((t) => t.id !== id));
  };
  // Render each todo item
  const renderTodoItem = ({ item }: { item: Todo }) => (
    <View
      style={[
        styles.todoItem,
        item.id === "1" && styles.firstTodoItem, // Special styling for the first item
      ]}
    >
      {/* Check/Uncheck */}
      <TouchableOpacity onPress={() => toggleTodo(item.id)}>
        <Ionicons
          name={item.completed ? "checkmark-circle" : "ellipse-outline"}
          size={28}
          color={item.completed ? colors.green500 : colors.gray400}
        />
      </TouchableOpacity>

      {/* Name or Input */}
      {editingId === item.id ? (
        <TextInput
          style={styles.editInput}
          value={editingText}
          onChangeText={setEditingText}
          autoFocus
        />
      ) : (
        <Text
          style={[styles.todoText, item.completed && styles.completedTodoText]}
        >
          {item.name}
        </Text>
      )}

      {/* Actions */}
      {editingId === item.id ? (
        <View style={styles.actionButtons}>
          <TouchableOpacity
            onPress={() => saveEdit(item.id)}
            style={styles.actionButton}
          >
            <Ionicons name="checkmark-done" size={22} color={colors.green500} />
          </TouchableOpacity>
          <TouchableOpacity onPress={cancelEdit} style={styles.actionButton}>
            <Ionicons name="close-circle" size={22} color={colors.red500} />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.actionButtons}>
          <TouchableOpacity
            onPress={() => startEditing(item.id, item.name)}
            style={styles.actionButton}
          >
            <Ionicons name="pencil" size={22} color={colors.blue500} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => deleteTodo(item.id)}
            style={styles.actionButton}
          >
            <Ionicons name="trash" size={22} color={colors.red500} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Main Card */}
      <View style={styles.mainCard}>
        {/* Header */}
        <Text style={styles.header}>My Todos</Text>

        {/* Input Row */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Add a new task..."
            placeholderTextColor={colors.gray500}
            value={newTodo}
            onChangeText={setNewTodo}
            onSubmitEditing={addTodo}
          />
          <TouchableOpacity style={styles.addButton} onPress={addTodo}>
            <Ionicons name="add" size={26} color="white" />
          </TouchableOpacity>
        </View>

        {/* Todo List */}
        <FlatList
          style={styles.todoList}
          data={todos}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No tasks yet. Add one above! ✨
            </Text>
          }
          renderItem={renderTodoItem}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    width: "100%",
    backgroundColor: colors.gray900,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  mainCard: {
    width: "100%",
    maxWidth: 500,
    maxHeight: "90%",
    backgroundColor: colors.gray900,
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    fontSize: 32,
    fontWeight: "800",
    textAlign: "center",
    color: colors.white,
    marginBottom: 24,
    letterSpacing: 0.5,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.gray800,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  todoList: {
    maxHeight: 400,
    overflowY: "auto",
  },
  firstTodoItem: {
    marginTop: 16,
  },
  input: {
    flex: 1,
    color: colors.white,
    fontSize: 16,
  },
  addButton: {
    marginLeft: 12,
    backgroundColor: colors.blue500,
    padding: 8,
    borderRadius: 100,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.gray800,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  todoText: {
    flex: 1,
    marginLeft: 16,
    fontSize: 18,
    color: colors.white,
  },
  completedTodoText: {
    textDecorationLine: "line-through",
    color: colors.gray500,
  },
  editInput: {
    flex: 1,
    marginLeft: 16,
    backgroundColor: colors.gray700,
    color: colors.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    fontSize: 16,
  },
  actionButtons: {
    flexDirection: "row",
  },
  actionButton: {
    marginLeft: 12,
  },
  emptyText: {
    color: colors.gray400,
    textAlign: "center",
    fontSize: 16,
  },
});
