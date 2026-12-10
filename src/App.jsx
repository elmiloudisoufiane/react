import Footer from "./components/footer";
import Card from "./components/card";
import Header from "./components/header";
import users from "./data/data";
import Userstats from "./components/userstats";
import Counter from "./components/counter";
//import { SakuraRain } from "sakura-rain/react";


function App() {

  return (
    <>
     {/*<SakuraRain count={70} wind={0.25} />*/}
      <Header />
      <Userstats users={users} />
      {users.map((user) => <Card key={user.id} {...user} />)}
      <Counter />
      <Footer />
    </>
  );
}

export default App;