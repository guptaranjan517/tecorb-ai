"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { Menu, X, Brain, Sparkles } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "./ui/navigation-menu";
import { cn } from "../lib/utils";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-tecorb-darker-bg/80 backdrop-blur-md shadow-lg shadow-tecorb-purple/10"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center py-4">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-tecorb-purple to-tecorb-blue flex items-center justify-center neo-glow">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-tecorb-glow-purple to-tecorb-glow-blue bg-clip-text text-transparent">
            Tecorb AI
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <NavigationMenu>
            <NavigationMenuList className="flex space-x-8">
              <NavigationMenuItem>
                <Link
                  href="/"
                  className="relative px-3 py-2 inline-block font-medium hover-link"
                >
                  <span
                    className={`${
                      pathname === "/"
                        ? "text-tecorb-purple"
                        : "text-foreground"
                    } transition-colors duration-200`}
                  >
                    Home
                  </span>
                  <span
                    className={`nav-underline ${
                      pathname === "/" ? "active" : ""
                    }`}
                  ></span>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  href="/projects"
                  className="relative px-3 py-2 inline-block font-medium hover-link"
                >
                  <span
                    className={`${
                      pathname === "/projects"
                        ? "text-tecorb-purple"
                        : "text-foreground"
                    } transition-colors duration-200`}
                  >
                    Projects
                  </span>
                  <span
                    className={`nav-underline ${
                      pathname === "/projects" ? "active" : ""
                    }`}
                  ></span>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  href="/about"
                  className="relative px-3 py-2 inline-block font-medium hover-link"
                >
                  <span
                    className={`${
                      pathname === "/about"
                        ? "text-tecorb-purple"
                        : "text-foreground"
                    } transition-colors duration-200`}
                  >
                    About
                  </span>
                  <span
                    className={`nav-underline ${
                      pathname === "/about" ? "active" : ""
                    }`}
                  ></span>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  href="/contact"
                  className="relative px-3 py-2 inline-block font-medium hover-link"
                >
                  <span
                    className={`${
                      pathname === "/contact"
                        ? "text-tecorb-purple"
                        : "text-foreground"
                    } transition-colors duration-200`}
                  >
                    Contact
                  </span>
                  <span
                    className={`nav-underline ${
                      pathname === "/contact" ? "active" : ""
                    }`}
                  ></span>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Button className="bg-gradient-to-r from-tecorb-purple to-tecorb-blue hover:opacity-90 transition flex items-center space-x-2 neo-glow">
            <span>Request Demo</span>
            <Sparkles className="h-4 w-4" />
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground focus:outline-none"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6 text-tecorb-purple" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-tecorb-dark-bg/95 backdrop-blur-md shadow-lg border-t border-tecorb-purple/20 absolute left-0 right-0 top-full p-4 flex flex-col gap-4">
          <Link
            href="/"
            className="font-medium p-2 hover:bg-tecorb-purple/10 rounded-md transition-all duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/projects"
            className="font-medium p-2 hover:bg-tecorb-purple/10 rounded-md transition-all duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Projects
          </Link>
          <Link
            href="/about"
            className="font-medium p-2 hover:bg-tecorb-purple/10 rounded-md transition-all duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contact"
            className="font-medium p-2 hover:bg-tecorb-purple/10 rounded-md transition-all duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contact
          </Link>
          <Button
            className="bg-gradient-to-r from-tecorb-purple to-tecorb-blue hover:opacity-90 transition w-full flex items-center justify-center space-x-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <span>Request Demo</span>
            <Sparkles className="h-4 w-4" />
          </Button>
        </div>
      )}

      <style>{`
        .hover-link {
          position: relative;
        }
        
        .nav-underline {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 2px;
          width: 100%;
          background-color: #9b87f5;
          transform: scaleX(0);
          transition: transform 0.3s ease;
          transform-origin: left;
        }
        
        .hover-link:hover .nav-underline {
          transform: scaleX(1);
        }
        
        .nav-underline.active {
          transform: scaleX(1);
        }
      `}</style>
    </nav>
  );
};

// TypeScript interface for ListItem props
interface ListItemProps {
  className?: string;
  title: string;
  children: React.ReactNode;
  to: string;
  [key: string]: any;
}

const ListItem = ({
  className,
  title,
  children,
  to,
  ...props
}: ListItemProps) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          href={to}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
};
ListItem.displayName = "ListItem";

export default Navbar;
