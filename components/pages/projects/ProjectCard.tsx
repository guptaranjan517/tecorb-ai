import { Badge } from "components/ui/badge";
import { Button } from "components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "components/ui/card";
import { Clock, DollarSign, ExternalLink, Eye } from "lucide-react";
import Link from "next/link";

const ProjectCard = ({ project }) => {
  return (
    <Card
      key={project.id}
      className="group hover:shadow-lg transition-all duration-300 bg-card border-border"
    >
      <div className="relative overflow-hidden rounded-t-lg">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="capitalize">
            {project.category}
          </Badge>
        </div>
      </div>

      <CardHeader>
        <CardTitle className="text-xl text-card-foreground group-hover:text-primary transition-colors">
          {project.name}
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          {project.description}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex flex-wrap gap-1 mb-4">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <DollarSign className="h-4 w-4" />
            <span>From ${project.fixedPrice}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>${project.hourlyPrice}/hour</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2">
        {project.demoLink && (
          <Link href={project.demoLink} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              <Eye className="h-4 w-4 mr-2" />
              Demo
            </Button>
          </Link>
        )}
        <Link href={project.detailsLink} className="flex-1">
          <Button size="sm" className="w-full">
            <ExternalLink className="h-4 w-4 mr-2" />
            Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};
export default ProjectCard;
