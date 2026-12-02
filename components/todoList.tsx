import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { styles } from "../todoStyles";
import { Item } from "../hooks/useTodos"

interface Props {
    items: Item[];
    markAsDone: (id: string) => void;
    deleteTask: (id: string) => void;
}

const TodoList = ({ items, markAsDone, deleteTask}: Props) => (

  <FlatList
      data={items}
      extraData={items}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity onPress={()=> markAsDone(item.id)}
        onLongPress={() => deleteTask(item.id)}
        delayLongPress={500}>
        <View style={styles.rowFront}>

          <Text 
          key={item.done ? 'done' : 'undone'}
          style={[styles.taskText, item.done && styles.taskDone]}>{item.name}</Text>
      
        </View>
        </TouchableOpacity>
      )}>
      </FlatList>

);
export default TodoList;


