"use client";
import { useState, useEffect } from "react";
import { ArrowLeft, MapPin, ChartArea } from "lucide-react";
import { DemandData, ForecastResult } from "../types";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "components/ui/tabs";
import InputDataForm from "../components/InputDataForm";
import DemandMap from "components/DemandMap";
import { envConfig } from "config/envConfig";

const DemandForecastingPage = () => {
  const [activeTab, setActiveTab] = useState("input");
  const [inputData, setInputData] = useState<DemandData | null>(null);
  const [forecastResults, setForecastResults] = useState<ForecastResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock API call - in a real app, this would connect to your FastAPI backend
  const generateForecast = async (data: DemandData) => {
    setIsLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock forecast response - would come from your AI model via FastAPI
    const mockResults: ForecastResult[] = [
      {
        location_h3_index: data.location_h3_index,
        predicted_demand: data.historical_demand * 1.2,
        driver_positioning: [
          { lat: 40.7128, lng: -74.006, priority: 1 },
          { lat: 40.7138, lng: -74.0055, priority: 2 },
          { lat: 40.7118, lng: -74.0065, priority: 3 },
        ],
      },
      {
        location_h3_index: "8a283082b59ffff",
        predicted_demand: 145,
      },
      {
        location_h3_index: "8a283082b59ffee",
        predicted_demand: 98,
      },
      {
        location_h3_index: "8a283082b59efef",
        predicted_demand: 203,
      },
    ];

    setForecastResults(mockResults);
    setIsLoading(false);
    setActiveTab("results");
  };

  const handleSubmit = async (payloadData: DemandData) => {
    console.log(payloadData);
    const payload = {
      weekday: payloadData.day_of_week,
      // start_time: `${payloadData.start_hour_of_day}:00`,
      // end_time: `${payloadData.end_hour_of_day}:00`,
      start_time: `08:00`,
      end_time: `08:05`,
    };
    console.log(payload);
    const response = await fetch(`${envConfig.apiUrlforecast}/forecast-logic`, {
      method: "POST",
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const responseData = await response.json();
    console.log(responseData);
    // setInputData(data);
    // generateForecast(data);
  };

  // Set SEO meta tags
  useEffect(() => {
    document.title = "Demand Forecasting with Heat Maps | Tecorb";

    // Meta tags for SEO
    const metaTags = [
      {
        name: "description",
        content:
          "Predict demand patterns with visual heat maps for strategic resource allocation and planning.",
      },
      {
        name: "keywords",
        content:
          "Demand Forecasting, Heat Maps, Resource Allocation, AI Planning, Strategic Planning",
      },
      {
        property: "og:title",
        content: "Demand Forecasting with Heat Maps | Tecorb",
      },
      {
        property: "og:description",
        content:
          "Predict demand patterns with visual heat maps for strategic resource allocation and planning.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Demand Forecasting with Heat Maps | Tecorb",
      },
      {
        name: "twitter:description",
        content:
          "Predict demand patterns with visual heat maps for strategic resource allocation and planning.",
      },
    ];

    metaTags.forEach((tag) => {
      let metaElement = document.querySelector(
        `meta[${tag.name ? "name" : "property"}="${tag.name || tag.property}"]`
      );
      if (!metaElement) {
        metaElement = document.createElement("meta");
        if (tag.name) metaElement.setAttribute("name", tag.name);
        if (tag.property) metaElement.setAttribute("property", tag.property);
        document.head.appendChild(metaElement);
      }
      metaElement.setAttribute("content", tag.content);
    });

    // Clean up
    return () => {
      metaTags.forEach((tag) => {
        const selector = tag.name
          ? `meta[name="${tag.name}"]`
          : `meta[property="${tag.property}"]`;
        const element = document.querySelector(selector);
        if (element) element.removeAttribute("content");
      });
    };
  }, []);

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4">
        <Link
          href="/projects"
          className="inline-flex items-center mb-6 text-tecorb-purple hover:text-tecorb-purple/80"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            Demand Forecasting with Heat Maps
          </h1>
          <div className="h-1 w-20 bg-gradient-to-r from-tecorb-purple to-tecorb-blue mx-auto mb-6"></div>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Predict demand patterns with visual heat maps for strategic resource
            allocation and planning.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Card className="shadow-lg border-none">
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <ChartArea className="mr-2 h-5 w-5 text-tecorb-purple" />
                  Demand Intelligence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-6">
                  This tool uses advanced AI algorithms to analyze multiple
                  factors and predict demand patterns across geographic areas,
                  displayed as intuitive heat maps.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-tecorb-purple" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium">
                        Location-Based Analysis
                      </h3>
                      <p className="text-gray-600">
                        Identifies hotspots using H3 spatial indexing.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                      <ChartArea className="h-5 w-5 text-tecorb-purple" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium">
                        Real-time Forecasting
                      </h3>
                      <p className="text-gray-600">
                        Adapts to current conditions and events.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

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
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle>Enter Forecast Parameters</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <InputDataForm
                      onSubmit={handleSubmit}
                      isLoading={isLoading}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="results" className="mt-0">
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle>Demand Forecast Results</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[600px] w-full">
                      <DemandMap forecastResults={forecastResults} />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemandForecastingPage;
