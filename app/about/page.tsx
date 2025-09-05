"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Button } from "../../components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";

export default function AboutPage() {
  return (
    <Fragment>
      <div className="container mx-auto px-4 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About Tecorb Technologies
            </h1>
            <p className="text-xl text-muted-foreground">
              Pioneering AI solutions that transform businesses and drive
              innovation
            </p>
          </div>

          <div className="space-y-8 text-muted-foreground">
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Our Mission
              </h2>
              <p className="text-lg leading-relaxed">
                At Tecorb Technologies, we're dedicated to harnessing the power
                of artificial intelligence to solve complex business challenges.
                Our mission is to make advanced AI technologies accessible and
                practical for businesses of all sizes, enabling them to
                innovate, optimize, and thrive in the digital age.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Our Expertise
              </h2>
              <p className="text-lg leading-relaxed mb-4">
                With deep expertise in machine learning, natural language
                processing, computer vision, and data engineering, we create
                custom AI solutions tailored to your specific needs. Our team
                combines technical excellence with business acumen to deliver
                solutions that drive real value.
              </p>
              <ul className="grid md:grid-cols-2 gap-4 text-lg">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Machine Learning & AI
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Natural Language Processing
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Computer Vision
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Data Engineering
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Full-Stack Development
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Cloud Architecture
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Our Approach
              </h2>
              <p className="text-lg leading-relaxed">
                We believe in collaborative development, working closely with
                our clients to understand their unique challenges and
                objectives. Our agile approach ensures rapid prototyping,
                iterative development, and continuous feedback, resulting in
                solutions that truly meet your needs and exceed expectations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Why Choose Us
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Proven Track Record
                  </h3>
                  <p>
                    Successfully delivered AI solutions across education,
                    healthcare, finance, and more.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Cutting-Edge Technology
                  </h3>
                  <p>
                    Leveraging the latest AI frameworks and technologies for
                    optimal performance.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Custom Solutions
                  </h3>
                  <p>
                    Every solution is tailored to your specific business
                    requirements and goals.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Ongoing Support
                  </h3>
                  <p>
                    Comprehensive support and maintenance to ensure long-term
                    success.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <div className="text-center mt-16">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss how our AI expertise can help you achieve your
              goals.
            </p>
            <Link href="/contact">
              <Button size="lg" className="text-lg px-8 py-6">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Fragment>
  );
}
