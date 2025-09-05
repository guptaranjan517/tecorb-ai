import { useEffect, useRef, useState } from "react";

import { MapPin, TrendingUp } from "lucide-react";
import { ForecastResult } from "projects/demand-forecasting";
import { Card } from "./ui/card";
import { Label } from "./ui/label";

// This would typically use a mapping library like Mapbox GL or Leaflet with H3 integration
// For this demo, we'll create a simplified visual representation

interface DemandMapProps {
  forecastResults: ForecastResult[];
}

const DemandMap = ({ forecastResults }: DemandMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [selectedCell, setSelectedCell] = useState<ForecastResult | null>(null);

  // Color scale for demand intensity
  const getDemandColor = (demand: number) => {
    if (demand > 180) return "#ff3b30"; // high - red
    if (demand > 120) return "#ffcc00"; // medium - yellow
    return "#34c759"; // low - green
  };

  useEffect(() => {
    // In a real implementation, this would initialize and update the map
    // based on the forecastResults using H3.js and a mapping library
    console.log("Map would update with:", forecastResults);
  }, [forecastResults]);

  // Simulated map cells for visualization (hexagons)
  const renderMapCells = () => {
    return forecastResults.map((result, index) => {
      // More distributed layout for better visualization
      const columns = 3;
      const col = index % columns;
      const row = Math.floor(index / columns);
      const offsetX = row % 2 === 0 ? 0 : 40; // Offset even rows for hexagon packing

      const posX = 70 + col * 120 + offsetX;
      const posY = 80 + row * 100;

      return (
        <div
          key={result.location_h3_index}
          className="absolute cursor-pointer transition-all duration-300 hover:opacity-80 hover:scale-105"
          style={{
            width: "90px",
            height: "90px",
            top: `${posY}px`,
            left: `${posX}px`,
            backgroundColor: getDemandColor(result.predicted_demand),
            opacity: 0.8,
            clipPath:
              "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
          }}
          onClick={() => setSelectedCell(result)}
          title={`H3 Index: ${result.location_h3_index}\nPredicted Demand: ${result.predicted_demand}`}
        >
          <div className="h-full w-full flex items-center justify-center text-white font-bold">
            {result.predicted_demand}
          </div>
        </div>
      );
    });
  };

  // Simulated driver position markers
  const renderDriverPositions = () => {
    const driverPositions = forecastResults[0]?.driver_positioning || [];
    return driverPositions.map((position, index) => (
      <div
        key={index}
        className="absolute z-10"
        style={{
          top: `${50 + index * 60}px`,
          left: `${400 + (index % 2) * 30}px`,
        }}
      >
        <div className="bg-white p-1 rounded-full shadow-lg">
          <MapPin className="h-6 w-6 text-tecorb-purple" />
        </div>
        <div className="bg-white text-xs px-1 rounded absolute -mt-1 left-6">
          Driver {position.priority}
        </div>
      </div>
    ));
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Card className="p-4 bg-green-50 border-green-200">
          <div className="font-medium text-green-800">Low Demand</div>
          <div className="text-2xl font-bold text-green-600">&lt; 120</div>
        </Card>
        <Card className="p-4 bg-yellow-50 border-yellow-200">
          <div className="font-medium text-yellow-800">Medium Demand</div>
          <div className="text-2xl font-bold text-yellow-600">120 - 180</div>
        </Card>
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="font-medium text-red-800">High Demand</div>
          <div className="text-2xl font-bold text-red-600">&gt; 180</div>
        </Card>
      </div>

      <div
        className="relative h-[400px] bg-gray-100 border rounded-lg overflow-hidden"
        ref={mapRef}
      >
        <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1605810230434-7631ac76ec81?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1050&q=80')]"></div>

        {/* Simulated map grid */}
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-6">
          {Array.from({ length: 48 }).map((_, i) => (
            <div key={i} className="border border-gray-300 opacity-20"></div>
          ))}
        </div>

        {/* Render simulated hexagons */}
        {renderMapCells()}

        {/* Render driver position recommendations */}
        {renderDriverPositions()}

        {/* Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          <button className="bg-white w-8 h-8 flex items-center justify-center rounded shadow hover:bg-gray-100">
            +
          </button>
          <button className="bg-white w-8 h-8 flex items-center justify-center rounded shadow hover:bg-gray-100">
            −
          </button>
        </div>

        {/* H3 Resolution Selector */}
        <div className="absolute bottom-4 left-4 bg-white p-2 rounded shadow">
          <div className="text-xs text-gray-500 mb-1">H3 Resolution</div>
          <select className="text-sm border rounded p-1">
            <option value="8">8 (City Block)</option>
            <option value="9">9 (Building)</option>
            <option value="7">7 (Neighborhood)</option>
          </select>
        </div>
      </div>

      {selectedCell && (
        <Card className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <Label className="text-sm text-gray-500">Selected H3 Cell</Label>
              <div className="font-mono text-sm">
                {selectedCell.location_h3_index}
              </div>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Predicted Demand</Label>
              <div className="text-2xl font-bold">
                {selectedCell.predicted_demand}
              </div>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Trend</Label>
              <div className="flex items-center">
                <TrendingUp className="h-5 w-5 text-green-600 mr-1" />
                <span className="text-green-600 font-medium">+12%</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      <div className="text-sm text-gray-500 italic text-center">
        Note: This is a simulation. In a production environment, this would
        connect to a real mapping service with H3 geospatial indexing system
        integration.
      </div>
    </div>
  );
};

export default DemandMap;
