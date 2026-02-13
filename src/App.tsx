import { useTodos } from "./hooks/useTodos";
import { TodoInput } from "./components/TodoInput";
import { TodoList } from "./components/TodoList";
import { TodoFilter } from "./components/TodoFilter";
import styles from "./App.module.css";

function App() {
  const { todos, filter, activeCount, addTodo, toggleTodo, deleteTodo, setFilter } =
    useTodos();

  return (
    <div className={styles.app}>
      <h1>TODO</h1>
      <TodoInput onAdd={addTodo} />
      <TodoFilter current={filter} onChange={setFilter} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      <p className={styles.footer}>残りタスク: {activeCount}件</p>
    </div>
  );
}

export default App;
