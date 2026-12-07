import Footer from "./components/footer";
import Card from "./components/card";

function App() {

  const NewUser = {
    name: "John Doe",
    age: 30
  };
  const NewUser2 = {
    name: "Jane Smith",
    age: 25
  };
  const NewUser3 = {
    name: "Alice Johnson",
    age: 28
  };

  return (
    <>
      <Card {...NewUser} isSpecial={true} />
      <Card {...NewUser2} isSpecial={false} />
      <Card {...NewUser3} isSpecial={false} />
      <Footer />
    </>
  );
}

export default App;
