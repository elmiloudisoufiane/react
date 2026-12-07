import Footer from "./components/footer";
import Card from "./components/card";
import Header from "./components/header";
import users from "./data/data";

function App() {
  return (
    <>
      <Header />
      <Card {...users[0]}/>
      <Card {...users[1]}/>
      <Card {...users[2]}/>
      <Card {...users[3]}/>
      <Card {...users[4]}/>
      <Card {...users[5]}/>
      <Card {...users[6]}/>
      <Card {...users[7]}/>
      <Card {...users[8]}/>
      <Footer />
    </>
  );
}

export default App;
