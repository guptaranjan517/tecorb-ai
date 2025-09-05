"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Button } from "../../components/ui/button";
import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { Tabs, TabsContent } from "components/ui/tabs";
import { Fragment, useState } from "react";
import { Input } from "components/ui/input";
import { projects } from "shared/constants";
import ProjectCard from "components/pages/projects/ProjectCard";
import FilterList from "components/pages/projects/FilterList";

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const filteredProjects = projects
    .filter(
      (project) =>
        (activeTab === "all" || project.category === activeTab) &&
        (searchQuery === "" ||
          project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          project.description.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => a.position - b.position);

  return (
    <Fragment>
      <Navbar />

      <div className="container mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our AI Solutions Portfolio
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our comprehensive collection of AI-powered solutions
            designed to transform businesses across various industries.
          </p>
        </div>
        <div className="max-w-md mx-auto mb-10">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>
        <Tabs
          defaultValue="all"
          className="w-full"
          onValueChange={setActiveTab}
        >
          <FilterList />
          <TabsContent value={activeTab} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Ready to Start Your AI Project?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how we can create a custom AI solution tailored to
            your specific business needs.
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-lg px-8 py-6">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </Fragment>
  );
}
