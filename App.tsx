import { styles } from './todoStyles';
import TodoInput from './components/todoInput';
import TodoList from './components/todoList';
import useTodos from './hooks/useTodos';
import { View, Text } from 'react-native';


export default function App() {
  const { items, input, setInput, addTask, markAsDone, deleteTask } = useTodos()

  return (

    <View style={styles.container}>
       <Text style={styles.title}>Todo List </Text>
       <View style={styles.inputContainer}>

        <TodoInput input={input} addTask={addTask} setInput={setInput}></TodoInput>
      
      </View>

    <TodoList items={items} markAsDone={markAsDone} deleteTask={deleteTask}></TodoList>
    
    </View>
  
  );
};
