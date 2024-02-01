import type { FC } from "react";
import { projects } from "./Data";
import { Card } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
interface ProjectsProps {}

const Projects: FC<ProjectsProps> = ({}) => {
  return (
    <main className="flex justify-center gap-8 items-center flex-wrap">
      {projects.map((project) => (
        <Link key={project.id} href={`${project.Link}`}>
          <Card className="relative rounded-xl cursor-text">
            <Image
              src={project.image}
              alt="project image"
              className="xl:w-[565px] w-[256px] h-full transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300"
            />
            <div className="py-4 text-center text-gray-500 projectName">
              <h3 className=" xl:text-2xl font-bold text-xl">{project.name}</h3>
            </div>
          </Card>
        </Link>
      ))}
    </main>
  );
};
export default Projects;
