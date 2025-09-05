import { TabsList, TabsTrigger } from "components/ui/tabs";

const FilterList = () => {
  return (
    <div className="flex justify-center mb-8">
      <TabsList>
        <TabsTrigger value="all">All Projects</TabsTrigger>
        <TabsTrigger value="llm">LLM Solutions</TabsTrigger>
        <TabsTrigger value="rl">Reinforcement Learning</TabsTrigger>
        <TabsTrigger value="logistics">Logistics & Delivery</TabsTrigger>
      </TabsList>
    </div>
  );
};

export default FilterList;
