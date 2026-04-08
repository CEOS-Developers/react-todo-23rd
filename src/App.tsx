import "./App.css";
import Header from "./components/header";
import TodoInput from "./components/todoInput";

function App() {
  return (
    <main className="flex flex-col items-center gap-5">
      <Header />
      <TodoInput />
    </main>
  );
}

export default App;
