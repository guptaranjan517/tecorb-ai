import { Button } from "components/ui/button";
import { Card, CardContent } from "components/ui/card";
import { ShoppingBag } from "lucide-react";

const NoRecommendationFound = ({
  setActiveTab,
}: {
  setActiveTab: (tab: string) => void;
}) => {
  return (
    <Card className="border-none shadow-lg">
      <CardContent className="flex flex-col items-center justify-center py-12">
        <ShoppingBag className="h-16 w-16 text-gray-400 mb-4" />
        <h3 className="text-xl font-medium mb-2">No Recommendations Yet</h3>
        <p className="text-gray-600 text-center mb-6">
          Fill out the input form and click "Generate AI Recommendations" to see
          personalized product suggestions.
        </p>
        <Button onClick={() => setActiveTab("input")} variant="outline">
          Go to Input Form
        </Button>
      </CardContent>
    </Card>
  );
};

export default NoRecommendationFound;
