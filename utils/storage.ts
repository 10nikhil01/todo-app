import AsyncStorage from "@react-native-async-storage/async-storage";

export type Todo = {
  id: string;
  text: string;
  done: boolean;
};

const STORAGE_KEY = "todos";

export const saveTodos = async (todos: Todo[]): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(todos);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (error) {
    console.error("Error saving todos:", error);
  }
};

export const loadTodos = async (): Promise<Todo[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) as Todo[] : [];
  } catch (error) {
    console.error("Error loading todos:", error);
    return [];
  }
};
