import { useState } from "react";
import Hero from "../../Components/Hero";
import Categories from "../../Components/Categories";
import Catalog from "../../Components/Catalog";
import HowItWorks from "../../Components/HowItWorks";
import BecomeExpert from "../../Components/BecomeExpert";
import "./home.css";

const Home = () => {
  // Общее состояние: строка поиска + фильтры каталога.
  // Поднято сюда, чтобы Hero и Categories могли управлять каталогом.
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const [format, setFormat] = useState("all");

  const scrollToCatalog = () =>
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });

  const pickTopic = (t) => {
    setTopic(t);
    setFormat("all");
    scrollToCatalog();
  }; 

  return (
    <main>
      <Hero
        query={query}
        setQuery={setQuery}
        onSubmit={scrollToCatalog}
        onQuickPick={pickTopic}
      />
      <Categories onPick={pickTopic} />
      <Catalog
        query={query}
        topic={topic}
        setTopic={setTopic}
        format={format}
        setFormat={setFormat}
      />
      <HowItWorks />
      <BecomeExpert />
    </main>
  );
};

export default Home;
