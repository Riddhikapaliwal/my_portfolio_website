import React from "react";
import StartupProject from "../StartupProjects/StartupProject";
import {personalProjects} from "../../portfolio";
export default function Projects() {
  return (
    <StartupProject
      sectionId="opensource"
      section={{
        display: true,
        title: "Things I've Built",
        subtitle: "Personal projects and experiments.",
        projects: personalProjects
      }}
    />
  );
}
