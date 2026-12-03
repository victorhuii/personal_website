import WorkCollection from "../components/WorkCollection";
import groups from "../content/portfolioGroups";

export default function ProjectsPage() {
  return <WorkCollection scope="projects" groups={groups} />;
}
