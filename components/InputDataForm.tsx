import { useState } from "react";
import { Button } from "components/ui/button";
import { Input } from "components/ui/input";
import { Label } from "components/ui/label";
import { Checkbox } from "components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "components/ui/select";
import { DemandData, WeatherCondition } from "@/pages/DemandForecasting";
import { Info } from "lucide-react";
import { Slider } from "components/ui/slider";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "components/ui/tooltip";

interface InputDataFormProps {
  onSubmit: (data: DemandData) => void;
  isLoading: boolean;
}

const InputDataForm = ({ onSubmit, isLoading }: InputDataFormProps) => {
  const [timestamp, setTimestamp] = useState<string>(
    new Date().toISOString().slice(0, 16)
  );
  const [locationH3Index, setLocationH3Index] =
    useState<string>("8a283082b59ffff");
  const [historicalDemand, setHistoricalDemand] = useState<number>(120);
  const [weatherConditions, setWeatherConditions] =
    useState<WeatherCondition>("Clear");
  const [specialEventFlag, setSpecialEventFlag] = useState<boolean>(false);
  const [dayOfWeek, setDayOfWeek] = useState<number>(new Date().getDay());
  const [hourOfDay, setHourOfDay] = useState<number>(new Date().getHours());
  const [reinforcementReward, setReinforcementReward] = useState<number>(0.5);

  // Generate historical demand options from 10-200 with gaps of 10
  const historicalDemandOptions = Array.from(
    { length: 20 },
    (_, i) => (i + 1) * 10
  );

  // Generate hour options 0-23
  const hourOptions = Array.from({ length: 24 }, (_, i) => i);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formData: DemandData = {
      timestamp,
      location_h3_index: locationH3Index,
      historical_demand: historicalDemand,
      weather_conditions: weatherConditions,
      special_event_flag: specialEventFlag,
      day_of_week: dayOfWeek,
      hour_of_day: hourOfDay,
      reinforcement_reward: reinforcementReward,
    };

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="timestamp">Timestamp</Label>
          <Input
            id="timestamp"
            type="datetime-local"
            value={timestamp}
            onChange={(e) => setTimestamp(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">H3 Location Index</Label>
          <Input
            id="location"
            value={locationH3Index}
            onChange={(e) => setLocationH3Index(e.target.value)}
            required
            placeholder="New York"
          />
          <p className="text-sm text-muted-foreground">
            We currently only have data for New York
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="historical-demand">Historical Demand</Label>
          <Select
            value={historicalDemand.toString()}
            onValueChange={(value) => setHistoricalDemand(parseInt(value))}
          >
            <SelectTrigger id="historical-demand">
              <SelectValue placeholder="Select demand level" />
            </SelectTrigger>
            <SelectContent>
              {historicalDemandOptions.map((value) => (
                <SelectItem key={value} value={value.toString()}>
                  {value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="weather">Weather Conditions</Label>
          <Select
            value={weatherConditions}
            onValueChange={(value) =>
              setWeatherConditions(value as WeatherCondition)
            }
          >
            <SelectTrigger id="weather">
              <SelectValue placeholder="Select weather" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Clear">Clear</SelectItem>
              <SelectItem value="Rain">Rain</SelectItem>
              <SelectItem value="Snow">Snow</SelectItem>
              <SelectItem value="Cloudy">Cloudy</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="day-of-week">Day of Week</Label>
          <Select
            value={dayOfWeek.toString()}
            onValueChange={(value) => setDayOfWeek(parseInt(value))}
          >
            <SelectTrigger id="day-of-week">
              <SelectValue placeholder="Select day" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0">Sunday</SelectItem>
              <SelectItem value="1">Monday</SelectItem>
              <SelectItem value="2">Tuesday</SelectItem>
              <SelectItem value="3">Wednesday</SelectItem>
              <SelectItem value="4">Thursday</SelectItem>
              <SelectItem value="5">Friday</SelectItem>
              <SelectItem value="6">Saturday</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="hour-of-day">Hour of Day</Label>
          <Select
            value={hourOfDay.toString()}
            onValueChange={(value) => setHourOfDay(parseInt(value))}
          >
            <SelectTrigger id="hour-of-day">
              <SelectValue placeholder="Select hour" />
            </SelectTrigger>
            <SelectContent>
              {hourOptions.map((hour) => (
                <SelectItem key={hour} value={hour.toString()}>
                  {hour.toString().padStart(2, "0")}:00
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Label htmlFor="reinforcement-reward">Reinforcement Reward</Label>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent className="max-w-sm bg-white text-black p-4 rounded shadow-lg border border-gray-200">
                  <h4 className="font-bold mb-2">
                    Reinforcement Learning Integration
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li>
                      • Agent: Deep Q-Network recommending driver placements.
                    </li>
                    <li>• State: current demand heatmap + driver positions.</li>
                    <li>• Action: relocate K drivers to selected H3 cells.</li>
                    <li>
                      • Reward: negative wait time, positive completed trips.
                    </li>
                    <li>
                      • Loop: After each time window, rewards logged and agent
                      retrained offline daily.
                    </li>
                  </ul>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          <div className="pt-2 pb-4">
            <Slider
              id="reinforcement-reward"
              value={[reinforcementReward * 100]}
              min={1}
              max={99}
              step={1}
              onValueChange={(values) =>
                setReinforcementReward(values[0] / 100)
              }
              className="bg-transparent"
            />
          </div>

          <div className="flex justify-between text-sm text-muted-foreground">
            <span>0.01</span>
            <span>{reinforcementReward.toFixed(2)}</span>
            <span>0.99</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 pt-6">
          <Checkbox
            id="special-event"
            checked={specialEventFlag}
            onCheckedChange={(checked) => setSpecialEventFlag(checked === true)}
          />
          <Label htmlFor="special-event">Special Event Flag</Label>
        </div>
      </div>

      <Button
        type="submit"
        className="w-full bg-tecorb-purple hover:bg-tecorb-deep-purple"
        disabled={isLoading}
      >
        {isLoading ? "Generating Forecast..." : "Generate Demand Forecast"}
      </Button>
    </form>
  );
};

export default InputDataForm;
