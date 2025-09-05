import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import { BarChart3, ShoppingBag, TrendingUp } from "lucide-react";

const AIRecommendationDemo = () => {
  return (
    <div className="lg:col-span-1">
      <Card className="shadow-lg border-none">
        <CardHeader>
          <CardTitle className="flex items-center text-xl">
            <ShoppingBag className="mr-2 h-5 w-5 text-tecorb-purple" />
            AI Recommendation Engine
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 mb-6">
            Our recommendation system analyzes user behavior, preferences, and
            real-time interactions to deliver highly personalized product
            suggestions that increase conversion rates and customer
            satisfaction.
          </p>

          <div className="space-y-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-tecorb-purple" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium">
                  Personalized Suggestions
                </h3>
                <p className="text-gray-600">
                  Tailored recommendations based on user profile and behavior.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                <BarChart3 className="h-5 w-5 text-tecorb-purple" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium">Real-time Analytics</h3>
                <p className="text-gray-600">
                  Live performance metrics and learning curves.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIRecommendationDemo;
