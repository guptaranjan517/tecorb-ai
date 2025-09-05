"use client";

import {
  ArrowLeft,
  Box,
  Code,
  Database,
  GitBranch,
  Layers,
  MessageSquare,
  Network,
  Puzzle,
  LayoutGrid,
  TrendingUp,
  Users,
  Workflow,
  Webhook,
  Play,
  Rocket,
  Clock,
  Brain as BrainIcon,
  BarChart,
  ShoppingBag,
  HeartPulse,
  Building2,
  GraduationCap as GraduationCapIcon,
} from "lucide-react";
import { Button } from "components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import { useRouter } from "next/navigation";

const MultiAgentUIToolPage = () => {
  const router = useRouter();

  return (
    <>
      <div className="pt-32 pb-20 bg-tecorb-dark-bg text-white">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            className="mb-6 text-tecorb-purple hover:text-tecorb-purple/80"
            onClick={() => router.push("/projects")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h1 className="text-4xl font-bold mb-4">
                Intelligent Agent-Based Automation
              </h1>
              <h2 className="text-2xl text-tecorb-purple mb-6">
                No-Code AI Workflows for Scalable Business Systems
              </h2>

              <div className="prose prose-lg prose-invert max-w-none mb-10">
                <p>
                  At Tecorb Technologies, we specialize in building
                  AI/ML-powered platforms that empower businesses to scale
                  intelligently through automation and smart integrations. One
                  of our standout innovations is a fully customizable, no-code
                  automation system — inspired by architectures like Make.com —
                  that enables users to build complex workflows by simply
                  connecting agents and modules on a visual canvas.
                </p>
              </div>

              {/* Project Overview */}
              <section className="mb-12">
                <Card className="p-6 shadow-lg border-none bg-white/10 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-2xl text-tecorb-purple">
                      Project Overview: No-Code Intelligent Agent Automation
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-zinc-100">
                    <p>
                      We designed and delivered a modular AI-driven automation
                      system where users — without writing a single line of code
                      — can build intelligent workflows by dragging and dropping
                      agents (autonomous units) and modules (task-specific
                      components) on a canvas. These components communicate over
                      secure APIs and Model Context Protocol (MCP), ensuring
                      modularity, reusability, and real-time data flow.
                    </p>
                  </CardContent>
                </Card>
              </section>

              {/* Visual Representation */}
              <section className="mb-12">
                <h2 className="text-3xl font-bold mb-6 text-tecorb-purple">
                  Visual Builder Interface
                </h2>
                <div className="relative rounded-xl overflow-hidden mb-8 bg-gradient-to-r from-zinc-800 to-zinc-900 p-8 shadow-lg border border-zinc-700">
                  <div className="flex flex-col items-center">
                    <div className="w-full max-w-3xl bg-black/40 backdrop-blur-sm rounded-lg p-6 border border-zinc-700">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex space-x-2">
                          <div className="w-3 h-3 rounded-full bg-red-500"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                          <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <div className="text-sm text-zinc-400">
                          Agent Workflow Builder
                        </div>
                      </div>

                      {/* Canvas visualization */}
                      <div className="grid grid-cols-3 gap-6">
                        <div className="flex flex-col items-center">
                          <div className="w-full p-4 rounded-lg bg-tecorb-purple/20 border border-tecorb-purple/30 mb-2">
                            <div className="flex items-center">
                              <Webhook className="h-4 w-4 mr-2 text-tecorb-purple" />
                              <div className="text-sm text-tecorb-purple font-medium">
                                Gmail Trigger
                              </div>
                            </div>
                          </div>
                          <div className="h-6 w-px bg-tecorb-purple/50"></div>
                          <div className="w-full p-4 rounded-lg bg-tecorb-purple/20 border border-tecorb-purple/30">
                            <div className="flex items-center">
                              <MessageSquare className="h-4 w-4 mr-2 text-tecorb-purple" />
                              <div className="text-sm text-tecorb-purple font-medium">
                                NLP Intent Analyzer
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col items-center mt-12">
                          <div className="w-full p-4 rounded-lg bg-blue-500/20 border border-blue-500/30 mb-2">
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-2 text-blue-400" />
                              <div className="text-sm text-blue-400 font-medium">
                                Lead Qualification
                              </div>
                            </div>
                          </div>
                          <div className="h-6 w-px bg-blue-500/50"></div>
                          <div className="w-full p-4 rounded-lg bg-blue-500/20 border border-blue-500/30">
                            <div className="flex items-center">
                              <Database className="h-4 w-4 mr-2 text-blue-400" />
                              <div className="text-sm text-blue-400 font-medium">
                                CRM Sync Agent
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col items-center">
                          <div className="w-full p-4 rounded-lg bg-green-500/20 border border-green-500/30 mb-2">
                            <div className="flex items-center">
                              <MessageSquare className="h-4 w-4 mr-2 text-green-400" />
                              <div className="text-sm text-green-400 font-medium">
                                Reply Generator
                              </div>
                            </div>
                          </div>
                          <div className="h-6 w-px bg-green-500/50"></div>
                          <div className="w-full p-4 rounded-lg bg-green-500/20 border border-green-500/30">
                            <div className="flex items-center">
                              <Network className="h-4 w-4 mr-2 text-green-400" />
                              <div className="text-sm text-green-400 font-medium">
                                Email Sender
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="mt-4 text-zinc-400 text-sm text-center">
                      Visual drag-and-drop interface for building multi-agent
                      workflows
                    </p>
                  </div>
                </div>
              </section>

              {/* Key Features */}
              <section className="mb-12">
                <h2 className="text-3xl font-bold mb-6 text-tecorb-purple">
                  Key Features of Our No-Code AI Platform
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <Card className="p-6 shadow-lg border-none bg-white/10 backdrop-blur-sm">
                    <div className="flex items-start">
                      <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <LayoutGrid className="h-5 w-5 text-tecorb-purple" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">
                          Visual Canvas with Drag-and-Drop Logic
                        </h3>
                        <p className="text-zinc-300">
                          Our platform features an intuitive visual interface
                          where users can create and configure workflows by
                          dragging and connecting agents and modules. This
                          dramatically reduces development time and empowers
                          non-developers to build powerful systems.
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 shadow-lg border-none bg-white/10 backdrop-blur-sm">
                    <div className="flex items-start">
                      <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <Puzzle className="h-5 w-5 text-tecorb-purple" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">
                          Modular Agent and Module Architecture
                        </h3>
                        <p className="text-zinc-300">
                          The system is built around plug-and-play
                          components—"agents" for decision-making and "modules"
                          for task execution. Each unit is independently
                          deployable, reusable, and can be configured with
                          minimal technical input.
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 shadow-lg border-none bg-white/10 backdrop-blur-sm">
                    <div className="flex items-start">
                      <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <BrainIcon className="h-5 w-5 text-tecorb-purple" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">
                          AI/ML-Powered Decision Making
                        </h3>
                        <p className="text-zinc-300">
                          Many of our agents leverage machine learning models to
                          classify data, predict outcomes, and optimize decision
                          flows in real-time. This makes workflows context-aware
                          and adaptive.
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 shadow-lg border-none bg-white/10 backdrop-blur-sm">
                    <div className="flex items-start">
                      <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <GitBranch className="h-5 w-5 text-tecorb-purple" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">
                          Built-In Model Context Protocol (MCP) Compatibility
                        </h3>
                        <p className="text-zinc-300">
                          Our architecture is MCP-native, ensuring seamless
                          communication with AI models and agents across
                          different systems. It supports real-time data
                          streaming and task chaining using standardized APIs.
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="p-6 shadow-lg border-none bg-white/10 backdrop-blur-sm">
                    <div className="flex items-start">
                      <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <Code className="h-5 w-5 text-tecorb-purple" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">
                          FastAPI-Powered Backend Services
                        </h3>
                        <p className="text-zinc-300">
                          Each module is encapsulated as a microservice using
                          FastAPI, ensuring high performance, strong security
                          controls, and easy scalability.
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 shadow-lg border-none bg-white/10 backdrop-blur-sm">
                    <div className="flex items-start">
                      <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <Webhook className="h-5 w-5 text-tecorb-purple" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">
                          Real-Time Trigger and Response System
                        </h3>
                        <p className="text-zinc-300">
                          The platform supports webhook-based or schedule-based
                          triggers, enabling automation flows to react to events
                          such as incoming emails, scheduled times, API calls,
                          or external signals in real time.
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              </section>

              {/* Core Agents and Modules */}
              <section className="mb-12">
                <h2 className="text-3xl font-bold mb-6 text-tecorb-purple">
                  Core Agents and Modules
                </h2>
                <div className="prose prose-lg prose-invert max-w-none mb-6">
                  <p>
                    Our system includes several categories of intelligent agents
                    and modules, each fulfilling specific roles in the
                    automation workflow.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-6 border border-zinc-700">
                  <h3 className="text-xl font-bold mb-4 text-tecorb-purple">
                    Trigger Modules
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-zinc-800/70 p-4 rounded-lg">
                      <div className="flex items-center mb-3">
                        <div className="h-8 w-8 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-3 flex-shrink-0">
                          <Webhook className="h-4 w-4 text-tecorb-purple" />
                        </div>
                        <h4 className="font-medium">Gmail Trigger</h4>
                      </div>
                      <p className="text-sm text-zinc-300">
                        Monitors inbox for new emails based on customizable
                        filters
                      </p>
                    </div>

                    <div className="bg-zinc-800/70 p-4 rounded-lg">
                      <div className="flex items-center mb-3">
                        <div className="h-8 w-8 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-3 flex-shrink-0">
                          <Network className="h-4 w-4 text-tecorb-purple" />
                        </div>
                        <h4 className="font-medium">Webhook Listener</h4>
                      </div>
                      <p className="text-sm text-zinc-300">
                        Initiates workflows from external API calls
                      </p>
                    </div>

                    <div className="bg-zinc-800/70 p-4 rounded-lg">
                      <div className="flex items-center mb-3">
                        <div className="h-8 w-8 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-3 flex-shrink-0">
                          <Clock className="h-4 w-4 text-tecorb-purple" />
                        </div>
                        <h4 className="font-medium">Schedule Trigger</h4>
                      </div>
                      <p className="text-sm text-zinc-300">
                        Runs workflows on timed intervals or cron schedules
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-6 border border-zinc-700">
                  <h3 className="text-xl font-bold mb-4 text-tecorb-purple">
                    AI/ML-based Agents
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-zinc-800/70 p-4 rounded-lg">
                      <div className="flex items-center mb-3">
                        <div className="h-8 w-8 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-3 flex-shrink-0">
                          <MessageSquare className="h-4 w-4 text-tecorb-purple" />
                        </div>
                        <h4 className="font-medium">NLP Intent Analyzer</h4>
                      </div>
                      <p className="text-sm text-zinc-300">
                        Processes textual data to extract meaning and categorize
                        intent
                      </p>
                    </div>

                    <div className="bg-zinc-800/70 p-4 rounded-lg">
                      <div className="flex items-center mb-3">
                        <div className="h-8 w-8 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-3 flex-shrink-0">
                          <Users className="h-4 w-4 text-tecorb-purple" />
                        </div>
                        <h4 className="font-medium">
                          Lead Qualification Engine
                        </h4>
                      </div>
                      <p className="text-sm text-zinc-300">
                        Scores and categorizes leads based on multiple criteria
                      </p>
                    </div>

                    <div className="bg-zinc-800/70 p-4 rounded-lg">
                      <div className="flex items-center mb-3">
                        <div className="h-8 w-8 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-3 flex-shrink-0">
                          <BrainIcon className="h-4 w-4 text-tecorb-purple" />
                        </div>
                        <h4 className="font-medium">Content Generator</h4>
                      </div>
                      <p className="text-sm text-zinc-300">
                        Creates contextual, personalized text content for
                        various channels
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Use Cases */}
              <section className="mb-12">
                <h2 className="text-3xl font-bold mb-6 text-tecorb-purple">
                  Use Cases
                </h2>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8 border border-zinc-700">
                  <h3 className="text-2xl font-bold mb-4">
                    Use Case 1: Automating Social Media Posting
                  </h3>
                  <p className="mb-6 text-zinc-300">
                    We helped our client automate their social media publishing
                    across platforms like LinkedIn, Instagram, and Facebook.
                    Here's how the flow works in our drag-and-drop agent canvas:
                  </p>

                  <div className="border-l-2 border-tecorb-purple pl-6 space-y-6 mb-4">
                    <div className="relative">
                      <div className="flex">
                        <div className="h-4 w-4 rounded-full bg-tecorb-purple absolute -left-[2rem] top-1"></div>
                        <div>
                          <h4 className="text-lg font-bold">
                            Content Scheduler Agent (Trigger)
                          </h4>
                          <p className="text-zinc-300">
                            Initiates the process based on user-defined
                            publishing schedules or manual input.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="flex">
                        <div className="h-4 w-4 rounded-full bg-tecorb-purple absolute -left-[2rem] top-1"></div>
                        <div>
                          <h4 className="text-lg font-bold">
                            Content Formatter Module
                          </h4>
                          <p className="text-zinc-300">
                            Formats text and media content according to the
                            specifications of each social media platform.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="flex">
                        <div className="h-4 w-4 rounded-full bg-tecorb-purple absolute -left-[2rem] top-1"></div>
                        <div>
                          <h4 className="text-lg font-bold">
                            Platform Selector Agent
                          </h4>
                          <p className="text-zinc-300">
                            Determines which platforms (LinkedIn, Instagram,
                            Facebook) the content should be routed to.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="flex">
                        <div className="h-4 w-4 rounded-full bg-tecorb-purple absolute -left-[2rem] top-1"></div>
                        <div>
                          <h4 className="text-lg font-bold">
                            Social Media Poster Modules
                          </h4>
                          <p className="text-zinc-300">
                            Each module handles publishing content to its
                            respective platform using official APIs and returns
                            success/error logs to the workflow.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="flex">
                        <div className="h-4 w-4 rounded-full bg-tecorb-purple absolute -left-[2rem] top-1"></div>
                        <div>
                          <h4 className="text-lg font-bold">
                            Slack Notification Agent
                          </h4>
                          <p className="text-zinc-300">
                            Notifies internal marketing teams with real-time
                            post-publish status, including links to the live
                            posts.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-zinc-300 font-medium">
                    This workflow ensures consistent messaging across platforms
                    and reduces posting effort by over 80%.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-zinc-700">
                  <h3 className="text-2xl font-bold mb-4">
                    Use Case 2: Auto-Responding to Client Leads via Email
                  </h3>
                  <p className="mb-6 text-zinc-300">
                    Our platform also enables businesses to respond to client
                    inquiries the moment a lead email arrives in the inbox.
                  </p>

                  <div className="border-l-2 border-tecorb-purple pl-6 space-y-6 mb-4">
                    <div className="relative">
                      <div className="flex">
                        <div className="h-4 w-4 rounded-full bg-tecorb-purple absolute -left-[2rem] top-1"></div>
                        <div>
                          <h4 className="text-lg font-bold">
                            Gmail Trigger Agent
                          </h4>
                          <p className="text-zinc-300">
                            Monitors the inbox for new lead emails based on
                            filters (sender, keywords, subject lines).
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="flex">
                        <div className="h-4 w-4 rounded-full bg-tecorb-purple absolute -left-[2rem] top-1"></div>
                        <div>
                          <h4 className="text-lg font-bold">
                            NLP Intent Analyzer
                          </h4>
                          <p className="text-zinc-300">
                            Parses the email content and classifies it into
                            categories such as pricing inquiry, demo request,
                            support, etc.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="flex">
                        <div className="h-4 w-4 rounded-full bg-tecorb-purple absolute -left-[2rem] top-1"></div>
                        <div>
                          <h4 className="text-lg font-bold">
                            Lead Qualification Agent
                          </h4>
                          <p className="text-zinc-300">
                            Evaluates the prospect's value based on available
                            metadata, lead source, and past engagement.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="flex">
                        <div className="h-4 w-4 rounded-full bg-tecorb-purple absolute -left-[2rem] top-1"></div>
                        <div>
                          <h4 className="text-lg font-bold">
                            Auto Reply Generator Module
                          </h4>
                          <p className="text-zinc-300">
                            Uses a pre-trained LLM to draft a personalized,
                            intent-aware reply, referencing product features,
                            pricing links, or booking calendars.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-zinc-300 font-medium">
                    This setup drastically improves lead engagement by
                    eliminating response delays and maintaining consistent tone
                    and accuracy.
                  </p>
                </div>
              </section>

              {/* Industries */}
              <section className="mb-12">
                <h2 className="text-3xl font-bold mb-6 text-tecorb-purple">
                  Industries That Benefit from This System
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card className="p-6 shadow-lg border-none bg-white/10 backdrop-blur-sm">
                    <div className="flex items-start">
                      <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <BarChart className="h-5 w-5 text-tecorb-purple" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">
                          Digital Marketing
                        </h3>
                        <p className="text-zinc-300">
                          Automate content scheduling, performance monitoring,
                          and client reporting across multiple social platforms.
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 shadow-lg border-none bg-white/10 backdrop-blur-sm">
                    <div className="flex items-start">
                      <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <ShoppingBag className="h-5 w-5 text-tecorb-purple" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">E-Commerce</h3>
                        <p className="text-zinc-300">
                          Automate order confirmation emails, cart abandonment
                          responses, and customer support workflows using
                          AI-powered agents.
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 shadow-lg border-none bg-white/10 backdrop-blur-sm">
                    <div className="flex items-start">
                      <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <Rocket className="h-5 w-5 text-tecorb-purple" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">SaaS & Tech</h3>
                        <p className="text-zinc-300">
                          Integrate AI workflows to qualify leads, personalize
                          product recommendations, and improve onboarding
                          experiences.
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 shadow-lg border-none bg-white/10 backdrop-blur-sm">
                    <div className="flex items-start">
                      <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <HeartPulse className="h-5 w-5 text-tecorb-purple" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">Healthcare</h3>
                        <p className="text-zinc-300">
                          Streamline appointment scheduling, follow-up
                          reminders, and triage incoming patient emails with
                          AI-driven intent classification.
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 shadow-lg border-none bg-white/10 backdrop-blur-sm">
                    <div className="flex items-start">
                      <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <Building2 className="h-5 w-5 text-tecorb-purple" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">Real Estate</h3>
                        <p className="text-zinc-300">
                          Instantly respond to new property inquiries, qualify
                          potential buyers, and update CRM with client data in
                          real time.
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 shadow-lg border-none bg-white/10 backdrop-blur-sm">
                    <div className="flex items-start">
                      <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <GraduationCapIcon className="h-5 w-5 text-tecorb-purple" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">Education</h3>
                        <p className="text-zinc-300">
                          Use automated agents to manage student enrollment,
                          send course reminders, and provide AI-based tutoring
                          support.
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              </section>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1">
              {/* Interested in this project? Card */}
              <Card className="p-6 shadow-lg border-none bg-white mb-6">
                <h3 className="font-bold text-xl mb-4 text-violet-800">
                  Interested in this project?
                </h3>
                <div className="space-y-4">
                  <Button className="w-full bg-tecorb-purple hover:bg-tecorb-deep-purple">
                    Request a Quotation
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-tecorb-purple text-tecorb-purple hover:bg-tecorb-purple/10"
                  >
                    Schedule a Demo
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full text-tecorb-purple hover:text-tecorb-purple hover:bg-tecorb-purple/10"
                  >
                    Try Interactive Demo <Play className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>

              {/* Pricing Card */}
              <Card className="p-6 shadow-lg border-none bg-white mb-6">
                <h3 className="font-bold text-xl mb-4 text-violet-800">
                  Pricing
                </h3>
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-tecorb-purple/10 to-tecorb-purple/5 p-6 rounded-lg">
                    <h4 className="text-lg font-medium mb-2 text-violet-800">
                      Fixed Project Price
                    </h4>
                    <div className="text-3xl font-bold text-tecorb-purple">
                      $1,000
                    </div>
                    <p className="text-gray-700 mt-2">
                      Complete project implementation
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-tecorb-purple/10 to-tecorb-purple/5 p-6 rounded-lg">
                    <h4 className="text-lg font-medium mb-2 text-violet-800">
                      Hourly Rate
                    </h4>
                    <div className="text-3xl font-bold text-tecorb-purple">
                      $20<span className="text-lg">/hour</span>
                    </div>
                    <p className="text-gray-700 mt-2">
                      For customizations & maintenance
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MultiAgentUIToolPage;
