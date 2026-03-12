import { Header } from "@/features/Header";
import "./App.css";
import { Search } from "@/features/Search";
import { Sort } from "@/features/Sort";
import { GoodsList } from "@/features/Goods";
import { Footer } from "@/features/Footer";

function App() {
  return (
    <>
      <Header />
      <Search />
      <Sort />
      <GoodsList />
      <Footer />
    </>
  );
}

export default App;
