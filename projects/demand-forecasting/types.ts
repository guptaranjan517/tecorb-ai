import { ReactNode } from "react";

export type WeatherCondition = "Clear" | "Rain" | "Snow" | "Cloudy";

export interface DemandData {
  timestamp: string;
  location_h3_index: string;
  historical_demand: number;
  weather_conditions: WeatherCondition;
  special_event_flag: boolean;
  day_of_week: string;
  reinforcement_reward?: number;
  start_hour_of_day: number;
  end_hour_of_day: number;
}

export interface ForecastResult {
  location_h3_index: string;
  predicted_demand: number;
  driver_positioning?: {
    lat: number;
    lng: number;
    priority: number;
  }[];
}

export interface DemandForecastingProps {
  children?: ReactNode;
}
