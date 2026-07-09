import style from "./todoitem.module.css";
export default function TodoItem({ item, todos, setTodos }) {
  function handleDelete(item) {
    setTodos(todos.filter((todo) => todo !== item));
  }
  function handlClick(name) {
    setTodos(
      todos.map((todo) =>
        todo.name === name ? { ...todo, done: !item.done } : todo,
      ),
    );
  }
  const ClassName = item.done ? style.completed : "";
  return (
    <div className={style.item}>
      <div className={style.itemName}>
        <span className={ClassName} onClick={() => handlClick(item.name)}>
          {item.name}
        </span>
        <span>
          <button
            onClick={() => handleDelete(item)}
            className={style.deleteButton}
          >
            X
          </button>
        </span>
      </div>
      <hr className={style.lone} />
    </div>
  );
}
