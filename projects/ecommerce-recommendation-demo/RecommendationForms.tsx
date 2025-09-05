import { Button } from "components/ui/button";
import { Card, CardContent } from "components/ui/card";
import { Input } from "components/ui/input";
import { Label } from "components/ui/label";

import { useState } from "react";

const RecommendationForms = ({ handleSubmit, isLoading }) => {
  const [query, setQuery] = useState("");
  const [productNumber, setProductNumber] = useState(5);
  return (
    <div className="space-y-6">
      <Card className="border-none shadow-lg">
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <Label htmlFor="query">Product Name</Label>
              <Input
                id="query"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Product Name"
              />
            </div>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <Label htmlFor="productNumber">Number of Products</Label>
                <Input
                  id="productNumber"
                  type="number"
                  value={productNumber}
                  onChange={(e) => setProductNumber(parseInt(e.target.value))}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="flex justify-center">
        <Button
          onClick={() => handleSubmit(query, productNumber)}
          className="bg-tecorb-purple hover:bg-tecorb-deep-purple text-white px-8 py-3"
          disabled={isLoading}
        >
          {isLoading
            ? "Generating Recommendations..."
            : "Generate AI Recommendations"}
        </Button>
      </div>
    </div>
  );
};

export default RecommendationForms;
