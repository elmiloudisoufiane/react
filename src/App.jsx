import Footer from "./components/footer";
import Card from "./components/card";
import Header from "./components/header";
import users from "./data/data";
import Userstats from "./components/Userstat";
import Counter from "./components/counter";
import NamePreview from "./components/namePreview";
import { useState } from "react";
//import { SakuraRain } from "sakura-rain/react";


function App() {
  const [search, setSearch] = useState("");
  const [filterName, setFilterName] = useState("have22yo");

  const usersFilter = users.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()))

  const filteringName = usersFilter.filter((user) => {
    if (filterName === "have22yo") {
      return user.age >= 22;
    }

    if (filterName === "have21yo") {
      return user.age >= 21;
    }

    return true;
  })

  return (
    <>
      {/*<SakuraRain count={70} wind={0.25} />*/}
      <Header />
      <input placeholder="enter search ..." value={search} onChange={(e) => setSearch(e.target.value)} /><br />
      <NamePreview />
      <br />
      {/* add select options */}
      <select value={filterName} onChange={(e) => setFilterName(e.target.value)} >
        <option value="have22yo">22</option>
        <option value="have21yo">21</option>
        <option value="have20yo">20</option>
      </select>
      <Userstats users={filteringName} />
      {filteringName.map((user) => <Card key={user.id} {...user} />)}
      <Counter />
      <Footer />
    </>
  );
}

export default App;