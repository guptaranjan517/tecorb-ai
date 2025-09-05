import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";

const TechSpecification = () => {
  return (
    <section className="mb-12">
      <Card className="bg-zinc-800/50 border-zinc-700">
        <CardHeader>
          <CardTitle className="text-2xl text-tecorb-purple">
            Technical Specifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">
                AI & Processing
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-300">Language Model:</span>
                  <span className="text-white">LLaMA 3.2 (Meta)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-300">Acceleration:</span>
                  <span className="text-white">Groq Hardware</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-300">Retrieval:</span>
                  <span className="text-white">MCP + Vector Search</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-300">Learning:</span>
                  <span className="text-white">
                    Reinforcement Learning (PPO)
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">
                Infrastructure
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-300">Backend:</span>
                  <span className="text-white">FastAPI + WebSocket</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-300">Frontend:</span>
                  <span className="text-white">React + TypeScript</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-300">Database:</span>
                  <span className="text-white">PostgreSQL + Vector DB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-300">Storage:</span>
                  <span className="text-white">AWS S3</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default TechSpecification;
