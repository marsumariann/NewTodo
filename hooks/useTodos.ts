import { useReducer, useState } from "react";

export interface Item {
  id: string;
  name: string;
  done: boolean;
}

type Action =
| {type: 'Add_task'; title: string}
| {type: 'Toggle_task'; id: string}
| {type: 'Remove_task'; id: string};

const reducer = (state: Item[], action: Action): Item[] => {
  switch (action.type) {
    case 'Add_task':
      return [
        ...state,
        {
          id: Date.now().toString(),
          name: action.title,
          done: false,
        },
      ];
      case 'Toggle_task':
        return state.map((item) =>
        item.id === action.id ? {...item, done: !item.done } : item);
      case 'Remove_task':
        return state.filter((item) => item.id !== action.id);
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
        dispatch({ type: 'Add_task', title:input.trim() });
        setInput('');
      }
  };
  //Mark task as done
  const markAsDone = (id: string) => {
    dispatch({ type: 'Toggle_task', id: id});
  };

  //Delete task
  const deleteTask = (id: string) => {
    dispatch({type: 'Remove_task', id : id});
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
