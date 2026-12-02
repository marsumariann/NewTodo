import { View, TextInput, Button } from "react-native";
import { styles } from "../todoStyles";
import { Item } from "../hooks/useTodos"

interface Props {
  input: string;
  setInput: (text: string)=> void;
  addTask: () => void;
  saveData: () => void;

}

const TodoInput = ({ input, setInput, addTask}: Props) => (
      <View style={styles.inputContainer}>
      <TextInput
      style={styles.input}
      placeholder='Enter a new task'
      onChangeText={setInput}
      onSubmitEditing={addTask}
      value={input}
      ></TextInput>

      <Button title='Add' onPress={addTask}></Button>
      </View>
);

export default TodoInput;

