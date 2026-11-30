import { useState } from "react";
import CategoriesList from "../../components/CategoriesList";
import ChallengesList from "../../components/ChallengesList";
import TrendingCategoriesBox from "../../components/TrendingCategoriesBox";
import TopKCodersList from "../../components/TopKCodersList";

const Homepage = () => {
  // null = all categories
  const [category, setCategory] = useState(null);

  return (
    <div className="flex flex-col gap-2 p-4 md:flex-row">
      <div className="flex flex-col gap-4 md:flex-2">
        <h1 className="text-4xl pt-4">Challenges</h1>
        <p> Select Category </p>
        <CategoriesList selected={category} onSelect={setCategory} />
        <ChallengesList category={category} />
      </div>
      <div className="flex flex-col md:flex-1">
        <TrendingCategoriesBox />
        <TopKCodersList />
      </div>
    </div>
  );
};

export default Homepage;
