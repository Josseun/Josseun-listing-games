import Header from "./Components/Header";
import Home from "./Pages/Home";

function App() {
  return (
    <>
      <div className="dark:bg-secondary h-full min-h-screen w-full transition-all duration-300">
        <Header />
        <Home />
      </div>
    </>
  );
}

export default App;
