import { useState, useEffect } from "react";
import { Info } from "lucide-react";
import { DemandData, WeatherCondition } from "../types";
import { Label } from "components/ui/label";
import { Input } from "components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "components/ui/select";
import { Switch } from "components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "components/ui/tooltip";
import { Slider } from "components/ui/slider";
import { Button } from "components/ui/button";
import { timeOptions } from "shared/constants";

interface InputDataFormProps {
  onSubmit: (data: DemandData) => void;
  isLoading: boolean;
}

const InputDataForm = ({ onSubmit, isLoading }: InputDataFormProps) => {
  // Get current date and time for default timestamp
  const now = new Date();
  const formattedDateTime = now.toISOString().slice(0, 16);

  // Create demand values array (10-200 with steps of 10)
  const demandValues = Array.from({ length: 20 }, (_, i) =>
    String((i + 1) * 10)
  );

  const [formData, setFormData] = useState<DemandData>({
    timestamp: formattedDateTime,
    location_h3_index: "8a283082b59ffff", // Default to New York
    historical_demand: 100,
    weather_conditions: "Clear",
    special_event_flag: false,
    day_of_week: now
      .toLocaleDateString("en-US", { weekday: "short" })
      .toLocaleLowerCase(),
    start_hour_of_day: now.getHours(),
    end_hour_of_day: now.getHours() + 1,
    reinforcement_reward: 0.5,
  });

  // Validation: end hour must be greater than start hour
  const isHourRangeValid =
    formData.end_hour_of_day > formData.start_hour_of_day;

  const handleChange = (field: string, value: string | number | boolean) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const handleReinforcementChange = (value: number[]) => {
    setFormData({
      ...formData,
      reinforcement_reward: value[0],
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isHourRangeValid) return;
    onSubmit(formData);
  };
  console.log(formData);

  useEffect(() => {
    // Update the timestamp to current time when component mounts
    setFormData((prevData) => ({
      ...prevData,
      timestamp: formattedDateTime,
      hour_of_day: now.getHours(),
    }));
  }, [formattedDateTime]);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4">
          {/* <div>
            <Label htmlFor="timestamp">Timestamp</Label>
            <Input
              id="timestamp"
              type="datetime-local"
              value={formData.timestamp}
              onChange={(e) => handleChange("timestamp", e.target.value)}
              className="mt-1"
            />
          </div> */}

          <div>
            <Label htmlFor="location">H3 Location Index</Label>
            <Input
              id="location"
              value="New York"
              disabled
              className="mt-1 bg-gray-100"
            />
          </div>

          <div>
            <Label htmlFor="historical_demand">Historical Demand</Label>
            <Select
              value={String(formData.historical_demand)}
              onValueChange={(value) =>
                handleChange("historical_demand", parseInt(value))
              }
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select demand" />
              </SelectTrigger>
              <SelectContent>
                {demandValues.map((val) => (
                  <SelectItem key={val} value={val}>
                    {val}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="weather_conditions">Weather Conditions</Label>
            <Select
              value={formData.weather_conditions}
              onValueChange={(value) =>
                handleChange("weather_conditions", value)
              }
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select weather" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Clear">Clear</SelectItem>
                <SelectItem value="Rain">Rain</SelectItem>
                <SelectItem value="Snow">Snow</SelectItem>
                <SelectItem value="Fog">Fog</SelectItem>
                <SelectItem value="Thunderstorm">Thunderstorm</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="day_of_week">Day of Week</Label>
            <Select
              value={String(formData.day_of_week)}
              onValueChange={(value) =>
                handleChange("day_of_week", parseInt(value))
              }
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select day" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sun">Sunday</SelectItem>
                <SelectItem value="mon">Monday</SelectItem>
                <SelectItem value="tue">Tuesday</SelectItem>
                <SelectItem value="wed">Wednesday</SelectItem>
                <SelectItem value="thu">Thursday</SelectItem>
                <SelectItem value="fri">Friday</SelectItem>
                <SelectItem value="sat">Saturday</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="start_hour_of_day">Start Hour of Day (24h)</Label>
            <Select
              value={String(formData.start_hour_of_day)}
              onValueChange={(value) =>
                handleChange("start_hour_of_day", parseInt(value))
              }
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select hour" />
              </SelectTrigger>
              <SelectContent>
                {timeOptions.map((opt) => (
                  <SelectItem
                    key={opt.value}
                    value={String(opt.value)}
                    disabled={opt.value <= formData.end_hour_of_day}
                  >
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="end_hour_of_day">End Hour of Day (24h)</Label>
            {/* <Select
              value={String(formData.end_hour_of_day)}
              onValueChange={(value) =>
                handleChange("end_hour_of_day", parseInt(value))
              }
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select hour" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 24 }, (_, i) => (
                  <SelectItem
                    key={i}
                    value={String(i)}
                    disabled={i <= formData.start_hour_of_day}
                  >
                    {i.toString().padStart(2, "0")}:00
                  </SelectItem>
                ))}
              </SelectContent>
            </Select> */}

            <Select
              value={String(formData.end_hour_of_day)}
              onValueChange={(value) =>
                handleChange("end_hour_of_day", parseInt(value))
              }
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select time" />
              </SelectTrigger>
              <SelectContent>
                {timeOptions.map((opt) => (
                  <SelectItem key={opt.value} value={String(opt.value)}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Label htmlFor="special_event" className="mr-2">
                Special Event
              </Label>
              <Switch
                id="special_event"
                checked={formData.special_event_flag}
                onCheckedChange={(checked) =>
                  handleChange("special_event_flag", checked)
                }
              />
            </div>
          </div> */}
        </div>
      </div>

      <div>
        <div className="flex items-center mb-2">
          <Label htmlFor="reinforcement_reward" className="mr-2">
            Reinforcement Reward (Optional)
          </Label>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="h-4 w-4 text-gray-400" />
              </TooltipTrigger>
              <TooltipContent className="w-80 p-4">
                <h3 className="font-bold mb-2">
                  Reinforcement Learning Integration
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Agent: Deep Q-Network recommending driver placements.</li>
                  <li>State: current demand heatmap + driver positions.</li>
                  <li>Action: relocate K drivers to selected H3 cells.</li>
                  <li>Reward: negative wait time, positive completed trips.</li>
                  <li>
                    Loop: After each time window, rewards logged and agent
                    retrained offline daily.
                  </li>
                </ul>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        <div className="flex items-center gap-4">
          <Slider
            id="reinforcement_reward"
            min={0.01}
            max={0.99}
            step={0.01}
            value={[formData.reinforcement_reward || 0.5]}
            onValueChange={handleReinforcementChange}
            className="flex-1"
            disabled={true}
          />
          <span className="w-12 text-center">
            {formData.reinforcement_reward?.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Error message for invalid hour range */}
      {!isHourRangeValid && (
        <div className="text-red-500 text-sm mb-2">
          End hour must be greater than start hour.
        </div>
      )}

      <Button
        type="submit"
        className="w-full"
        disabled={isLoading || !isHourRangeValid}
      >
        {isLoading ? "Generating Forecast..." : "Generate Forecast"}
      </Button>
    </form>
  );
};

export default InputDataForm;
