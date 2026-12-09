import Footer from "./components/footer";
import Card from "./components/card";
import Header from "./components/header";
import users from "./data/data";
import Userstats from "./components/userstats";


function App() {

  let nameuser = users.filter((user) => user.age > 21)
  
  return (
    <>
      <Header />
      <Userstats users={users}/>
      {nameuser.length > 0 ? (
        <div>
          {nameuser.map((user) => <Card key={user.id} {...user} />)}
        </div>
      ) : (
        <div>no users</div>
      )}
      <Footer />
    </>
  );
}

export default App;
