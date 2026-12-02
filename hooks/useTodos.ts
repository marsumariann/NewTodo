import { useReducer, useState } from "react";

export interface Item {
  id: string;
  name: string;
  done: boolean;
}

type Action =
| {type: 'Add_task'; payload: string}
| {type: 'Toggle_task'; payload: string}
| {type: 'Remove_task'; payload: string};

const reducer = (state: Item[], action: Action): Item[] => {
  switch (action.type) {
    case 'Add_task':
      return [
        ...state,
        {
          id: Date.now().toString(),
          name: action.payload,
          done: false,
        },
      ];
      case 'Toggle_task':
        return state.map((item) =>
        item.id === action.payload ? {...item, done: !item.done } : item);
      case 'Remove_task':
        return state.filter((item) => item.id !== action.payload);
        default:
          return state;
  }
};

export const useTodos = () => {
    const[items, dispatch] = useReducer(reducer, []);
    const [input, setInput] = useState<string>('');

    //Add new task
  const addTask = () => {
      if (input.trim()) {
        dispatch({ type: 'Add_task', payload:input.trim() });
        setInput('');
      }
  };
  //Mark task as done
  const markAsDone = (id: string) => {
    dispatch({ type: 'Toggle_task', payload: id});
  };

  //Delete task
  const deleteTask = (id: string) => {
    dispatch({type: 'Remove_task', payload: id});
  }

  return{
    items,
    input,
    setInput,
    addTask,
    markAsDone,
    deleteTask,
  };

};

export default useTodos;
