import { getTodoListAction } from "@/actions/todos.actions";
import AddTodoForm from "@/components/AddTodoForm";

const Home = () => {
  return (
    <main className="container">
      {/* {todos.map((todo) => (
        <li>{todo.title}</li>
      ))} */}
      <AddTodoForm />
    </main>
  );
};

export default Home;
