import { getTodoListAction } from "@/actions/todos.actions";
import AddTodoForm from "@/components/AddTodoForm";
import { ModeToggle } from "@/components/ModeToggle";
import TodosTable from "@/components/TodosTable";

const Home = async () => {
  const todosList = await getTodoListAction();
  return (
    <main className="container px-20 mx-auto px-12  min-h-screen flex flex-col mt-13">
      <div className="flex justify-between align-center">
        <AddTodoForm />
        <ModeToggle />
      </div>
      <TodosTable todos={todosList} />
    </main>
  );
};

export default Home;
