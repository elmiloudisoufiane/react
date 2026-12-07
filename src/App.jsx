import Footer from "./components/footer";
import Card from "./components/card";

function App() {
  
  const NewUser = {
    name: "John Doe",
    age: 30
  };

  return (
    <>
      <Card User={NewUser} />
      <Footer />
    </>
  );
}

export default App;
