import { getTodoListAction } from "@/actions/todos.actions";
import AddTodoForm from "@/components/AddTodoForm";
import { ModeToggle } from "@/components/ModeToggle";
import TodoTable from "@/components/TodoTable";

const Home = async () => {
  const todos = await getTodoListAction();
  return (
    <main className="container px-20 mx-auto px-12  min-h-screen flex flex-col">
      <ModeToggle />
      97
      {todos.map((todo) => (
        <li key={todo.id}>{todo.title}</li>
      ))}
      <AddTodoForm />
      <TodoTable />
    </main>
  );
};

export default Home;
