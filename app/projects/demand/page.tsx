"use client";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  MapPin,
  ChartArea,
  Calendar,
  Clock,
  Settings,
  TrendingUp,
  Users,
  Brain,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import { Button } from "components/ui/button";
import { Input } from "components/ui/input";
import { Label } from "components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "components/ui/select";
import { Slider } from "components/ui/slider";
import DemandMap from "components/DemandMap";
import Link from "next/link";
import {
  minutesToTimeString,
  timeStringToMinutes,
  weekDays,
} from "shared/constants";
import axios from "axios";
import { envConfig } from "config/envConfig";
import Image from "next/image";

interface ForecastInputs {
  weekday: string;
  start_time: string;
  end_time: string;
}

// interface ForecastResults {
//   location_h3_index: string;
//   predicted_demand: number;
//   confidence_level: number;
//   driver_staging: boolean;
//   expected_wait_reduction: number;
//   trip_completion_rate: number;
// }

interface ForecastResults {
  filtered_csv: string;
  json_forecasted: string;
  json_summary: string;
  map_html: string;
  map_html_forecasted: string;
  plots: string[];
}
interface RLMetrics {
  totalRewardScore: number;
  avgWaitReduction: number;
  tripsCompleted: number;
  driverIdleReduction: number;
}

const DemandForecastingProject = () => {
  const [inputs, setInputs] = useState<ForecastInputs>({
    weekday: "sun",
    // start_time: `${payloadData.start_hour_of_day}:00`,
    // end_time: `${payloadData.end_hour_of_day}:00`,
    start_time: "08:00",
    end_time: "08:05",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [forecastedData, setForecastedData] = useState(null);
  const [pickupData, setPickupData] = useState(null);

  const [forecastResults, setForecastResults] =
    useState<ForecastResults | null>(null);
  const [rlMetrics, setRlMetrics] = useState<RLMetrics | null>(null);
  const [showResults, setShowResults] = useState(false);

  // Set SEO meta tags
  useEffect(() => {
    document.title =
      "Demand Forecasting with Heat Maps - Advanced Analytics | Tecorb";

    const metaTags = [
      {
        name: "description",
        content:
          "Advanced demand forecasting with interactive heat maps, reinforcement learning optimization, and real-time analytics for strategic resource allocation.",
      },
      {
        name: "keywords",
        content:
          "Demand Forecasting, Heat Maps, Reinforcement Learning, H3 Spatial Index, Driver Optimization, Traffic Analytics",
      },
      {
        property: "og:title",
        content:
          "Demand Forecasting with Heat Maps - Advanced Analytics | Tecorb",
      },
      {
        property: "og:description",
        content:
          "Advanced demand forecasting with interactive heat maps and reinforcement learning optimization.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content:
          "Demand Forecasting with Heat Maps - Advanced Analytics | Tecorb",
      },
      {
        name: "twitter:description",
        content:
          "Advanced demand forecasting with interactive heat maps and reinforcement learning optimization.",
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

  const generateForecast = async () => {
    setIsLoading(true);
    const payload = {
      weekday: inputs.weekday,
      // start_time: `${payloadData.start_hour_of_day}:00`,
      // end_time: `${payloadData.end_hour_of_day}:00`,
      start_time: `08:00`,
      end_time: `08:05`,
    };

    try {
      const response = await axios.post(
        `${envConfig.apiUrlforecast}/forecast-logic`,
        {
          ...payload,
        }
      );
      console.log({ response });

      if (response.status === 200) {
        setIsLoading(false);
        setForecastResults(response.data);
        setShowResults(true);
        const forecatsResponse = await axios.get(response.data.json_forecasted);
        console.log("Pickup Summary:", forecatsResponse.data);
        setForecastedData(forecatsResponse.data);
        const pickupResponse = await axios.get(response.data.json_summary);
        console.log("Pickup Summary:", pickupResponse.data);
        setPickupData(pickupResponse.data);
      }
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <Link
            href="/projects"
            className="inline-flex items-center text-tecorb-purple hover:text-tecorb-purple/80"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
          </Link>

          <Link href="/admin-login">
            <Button
              variant="outline"
              className="border-tecorb-purple text-tecorb-purple hover:bg-tecorb-purple/10"
            >
              Admin Login
            </Button>
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            Demand Forecasting with Heat Maps
          </h1>
          <div className="h-1 w-20 bg-gradient-to-r from-tecorb-purple to-tecorb-blue mx-auto mb-6"></div>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Advanced AI-powered demand forecasting with interactive heat maps,
            reinforcement learning optimization, and real-time analytics for
            strategic resource allocation.
          </p>
        </div>

        {!showResults && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Left Side - Key Features */}
            <Card className="shadow-lg border-none h-fit">
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <ChartArea className="mr-2 h-5 w-5 text-tecorb-purple" />
                  Key Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-tecorb-purple" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium">
                        H3 Spatial Indexing
                      </h3>
                      <p className="text-gray-600">
                        Precise location-based demand prediction using Uber's H3
                        hexagonal grid system for optimal spatial analysis.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                      <Brain className="h-5 w-5 text-tecorb-purple" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium">
                        AI-Powered Predictions
                      </h3>
                      <p className="text-gray-600">
                        Advanced machine learning models that consider weather,
                        events, traffic, and historical patterns.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-tecorb-purple" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium">
                        Reinforcement Learning
                      </h3>
                      <p className="text-gray-600">
                        Continuous optimization through RL algorithms that
                        improve driver positioning and reduce wait times.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                      <BarChart3 className="h-5 w-5 text-tecorb-purple" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium">
                        Real-time Analytics
                      </h3>
                      <p className="text-gray-600">
                        Interactive heat maps and performance metrics that
                        update in real-time for immediate insights.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Right Side - Forecast Parameters */}
            <Card className="shadow-lg border-none">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="mr-2 h-5 w-5 text-tecorb-purple" />
                  Forecast Parameters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* City/Region Dropdown */}
                <div className="space-y-2">
                  <Label className="flex items-center">
                    <MapPin className="mr-2 h-4 w-4" />
                    City/Region
                  </Label>
                  <Select
                    value={"new-york"}
                    onValueChange={(value) =>
                      setInputs((prev) => ({ ...prev, city: value }))
                    }
                    disabled
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new-york">New York</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-gray-500">
                    Currently, only New York data is supported.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center">
                    <MapPin className="mr-2 h-4 w-4" />
                    Day of Week
                  </Label>
                  <Select
                    value={inputs.weekday}
                    onValueChange={(value) =>
                      setInputs((prev) => ({ ...prev, weekday: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue
                        placeholder={weekDays[0].label}
                        defaultValue={weekDays[0].value}
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {weekDays.map((days) => (
                        <SelectItem key={days.value} value={days.value}>
                          {days.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Time Slider */}
                <div className="space-y-2">
                  <Label className="flex items-center">
                    <Clock className="mr-2 h-4 w-4" />
                    Start Hour of Day: {inputs.start_time}
                  </Label>
                  <Slider
                    value={[timeStringToMinutes(inputs.start_time)]}
                    onValueChange={(value) =>
                      setInputs((prev) => ({
                        ...prev,
                        start_time: minutesToTimeString(value[0]),
                      }))
                    }
                    max={1435}
                    min={0}
                    step={15}
                    className="w-full"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center">
                    <Clock className="mr-2 h-4 w-4" />
                    End Hour of Day: {inputs.end_time}
                  </Label>
                  <Slider
                    value={[timeStringToMinutes(inputs.end_time)]}
                    onValueChange={(value) =>
                      setInputs((prev) => ({
                        ...prev,
                        end_time: minutesToTimeString(value[0]),
                      }))
                    }
                    max={1435}
                    min={0}
                    step={15}
                    className="w-full"
                  />
                </div>

                <Button
                  onClick={generateForecast}
                  disabled={isLoading}
                  className="w-full bg-tecorb-purple hover:bg-tecorb-purple/90"
                >
                  {isLoading ? "Generating Forecast..." : "Generate Forecast"}
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
        {/* Results Section */}
        {showResults && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold">Forecast Results</h2>
              <Button
                onClick={() => setShowResults(false)}
                variant="outline"
                className="border-tecorb-purple text-tecorb-purple hover:bg-tecorb-purple/10"
              >
                New Forecast
              </Button>
            </div>

            {/* Heatmap Visualization */}
            <Card className="shadow-lg border-none">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="mr-2 h-5 w-5 text-tecorb-purple" />
                  Interactive Heat Map
                </CardTitle>
              </CardHeader>
              <CardContent>
                <iframe
                  src={forecastResults.map_html}
                  className="h-[400px] w-full"
                ></iframe>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-none">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="mr-2 h-5 w-5 text-tecorb-purple" />
                  Interactive Heat Map
                </CardTitle>
              </CardHeader>
              <CardContent>
                <iframe
                  src={forecastResults.map_html_forecasted}
                  className="h-[400px] w-full"
                ></iframe>
              </CardContent>
            </Card>

            {/* Driver Recommendations */}
            <Card className="shadow-lg border-none">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="mr-2 h-5 w-5 text-tecorb-purple" />
                  Driver Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* {p.map((result, index) => (
                    <div
                      key={result.location_h3_index}
                      className="p-4 border rounded-lg bg-gray-50"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className="font-medium text-lg">
                          Cell #{index + 1}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            result.driver_staging
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {result.driver_staging
                            ? "Recommended"
                            : "Not Recommended"}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Demand</p>
                          <p className="font-medium text-lg">
                            {result.predicted_demand} rides
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600">Confidence</p>
                          <p className="font-medium text-lg">
                            {result.confidence_level}%
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600">Wait Reduction</p>
                          <p className="font-medium text-lg">
                            {result.expected_wait_reduction} min
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600">Completion Rate</p>
                          <p className="font-medium text-lg">
                            {result.trip_completion_rate}%
                          </p>
                        </div>
                      </div>
                    </div>
                  ))} */}
                </div>
              </CardContent>
            </Card>

            {/* Time Series Graph */}
            <Card className="shadow-lg border-none">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ChartArea className="mr-2 h-5 w-5 text-tecorb-purple" />
                  Time Series - Historical vs Forecasted Demand
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full bg-gray-50 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <div className="h-12 w-12 mx-auto mb-2">
                      {forecastResults.plots.map((plots, idx) => (
                        <Image
                          key={`plots_${idx}`}
                          src={plots}
                          alt="plots_image"
                          className="h-12 w-12 mx-auto mb-2"
                          width={48}
                          height={48}
                        />
                      ))}
                    </div>
                    {/* <BarChart3  /> */}
                    <p>
                      Line chart showing historical and forecasted demand trends
                    </p>
                    <p className="text-sm">
                      Based on selected H3 cell and time window
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* RL Metrics */}
            {
              // <Card className="shadow-lg border-none">
              //   <CardHeader>
              //     <CardTitle className="flex items-center">
              //       <Brain className="mr-2 h-5 w-5 text-tecorb-purple" />
              //       Reinforcement Learning Optimization
              //     </CardTitle>
              //   </CardHeader>
              //   <CardContent>
              //     <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
              //       <Image src={forecastResults?.plots[0] || ""} alt="s" fill />
              //       <div className="text-center p-4 bg-purple-50 rounded-lg">
              //         <div className="text-3xl font-bold text-tecorb-purple">
              //           {rlMetrics.totalRewardScore}
              //         </div>
              //         <div className="text-sm text-gray-600 mt-1">
              //           Total Reward Score
              //         </div>
              //       </div>
              //       <div className="text-center p-4 bg-green-50 rounded-lg">
              //         <div className="text-3xl font-bold text-green-600">
              //           {rlMetrics.avgWaitReduction}m
              //         </div>
              //         <div className="text-sm text-gray-600 mt-1">
              //           Avg Wait Reduction
              //         </div>
              //       </div>
              //       <div className="text-center p-4 bg-blue-50 rounded-lg">
              //         <div className="text-3xl font-bold text-blue-600">
              //           {rlMetrics.tripsCompleted}%
              //         </div>
              //         <div className="text-sm text-gray-600 mt-1">
              //           Trips Completed
              //         </div>
              //       </div>
              //       <div className="text-center p-4 bg-orange-50 rounded-lg">
              //         <div className="text-3xl font-bold text-orange-600">
              //           {rlMetrics.driverIdleReduction}%
              //         </div>
              //         <div className="text-sm text-gray-600 mt-1">
              //           Idle Time Reduction
              //         </div>
              //       </div>
              //     </div>
              //     <div className="bg-gray-50 p-4 rounded-lg">
              //       <h4 className="font-medium mb-3">Performance Comparison</h4>
              //       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              //         <div>
              //           <p className="text-gray-600">Before RL Optimization</p>
              //           <p className="font-medium">87% completion rate</p>
              //           <p className="font-medium">5.4 min avg wait</p>
              //         </div>
              //         <div>
              //           <p className="text-gray-600">After RL Optimization</p>
              //           <p className="font-medium text-green-600">
              //             93% completion rate (+6%)
              //           </p>
              //           <p className="font-medium text-green-600">
              //             3.1 min avg wait (-43%)
              //           </p>
              //         </div>
              //         <div>
              //           <p className="text-gray-600">Impact</p>
              //           <p className="font-medium text-blue-600">
              //             28% idle time reduction
              //           </p>
              //           <p className="font-medium text-blue-600">
              //             15% revenue increase
              //           </p>
              //         </div>
              //       </div>
              //     </div>
              //   </CardContent>
              // </Card>
            }
          </div>
        )}
      </div>
    </div>
  );
};

export default DemandForecastingProject;
