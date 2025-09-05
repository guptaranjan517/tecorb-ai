"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "components/ui/tabs";
import AIRecommendationDemo from "./AIRecommendation";
import RecommendationForms from "./RecommendationForms";
import NoRecommendationFound from "./NoRecommendationFound";
import RecommendationCard from "./RecommendationCard";
import Analytics from "./Analytics";
import Heading from "./Heading";
import { envConfig } from "config/envConfig";

export interface RecommendationData {
  name: string;
  brand: string;
  rating: number;
  review_count: number;
  score: number;
  image_url: string;
}

const EcommerceRecommendationEngine = () => {
  const [activeTab, setActiveTab] = useState("input");
  const [recommendations, setRecommendations] = useState<
    RecommendationData[] | null
  >([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (query: string, top_n: number) => {
    setIsLoading(true);
    console.log(query, top_n);
    const payload = {
      query,
      top_n,
    };

    try {
      console.log(payload);
      const response = await fetch(
        `${envConfig.apiUrlRecommendation}/recommend`,
        {
          method: "POST",
          body: JSON.stringify(payload),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const responseData = await response.json();
      console.log(responseData);
      setRecommendations(responseData);
      setIsLoading(false);
      setActiveTab("results");
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <Heading />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <AIRecommendationDemo />

            <div className="lg:col-span-2">
              <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
                className="w-full"
              >
                <TabsList className="grid grid-cols-2 mb-8 w-full">
                  <TabsTrigger value="input">Input Data</TabsTrigger>
                  <TabsTrigger value="results">View Results</TabsTrigger>
                </TabsList>

                <TabsContent value="input" className="mt-0">
                  <RecommendationForms
                    handleSubmit={handleSubmit}
                    isLoading={isLoading}
                  />
                </TabsContent>

                <TabsContent value="results" className="mt-0">
                  {recommendations.length > 0 ? (
                    <div className="space-y-6">
                      {/* Recommended Products */}
                      <Card className="border-none shadow-lg">
                        <CardHeader>
                          <CardTitle>Top Recommended Products</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {recommendations.map((product) => (
                              <RecommendationCard product={product} />
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  ) : (
                    <NoRecommendationFound setActiveTab={setActiveTab} />
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EcommerceRecommendationEngine;
