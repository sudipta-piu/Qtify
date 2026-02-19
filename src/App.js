import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import Songs from "./components/Songs/Songs";


function App() {
  return (
    <div>
      <Navbar searchData={[]} />
      <Hero />

      <Section
        title="Top Albums"
        api="https://qtify-backend.labs.crio.do/albums/top"
      />

      <Section
        title="New Albums"
        api="https://qtify-backend.labs.crio.do/albums/new"
      />
            <Songs />

    </div>
  );
}

export default App;
