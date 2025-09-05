export const envConfig = {
  apiUrlforecast:
    process.env.NEXT_PUBLIC_API_URL_Forecast || "http://13.233.214.195:3004",
  apiUrlRecommendation:
    process.env.NEXT_PUBLIC_API_URL_RECOMMENDATION ||
    "http://13.233.214.195:3006",
  apiUrlTutor:
    process.env.NEXT_PUBLIC_API_URL_TUTOR || "http://13.233.214.195:3007",
  apiUrlRag:
    process.env.NEXT_PUBLIC_API_URL_RAGS || "http://13.233.214.195:3005",
  apiUrlUnstructuredToStructuredData:
    process.env.NEXT_PUBLIC_API_URL_UNSTRUCTURED_TO_STRUCTURED_DATA ||
    "http://13.233.214.195:3008",
  apiUrlMultiAgent: "http://13.233.214.195:3009",
};
