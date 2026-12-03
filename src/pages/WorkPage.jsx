import WorkCollection from "../components/WorkCollection";
import { COMPANY_WORK } from "../content/workProjects";

const groups = [
  { id: "software-engineering", title: "Software Engineering", projects: COMPANY_WORK.filter(project => project.category === "Software Engineering") },
  { id: "data-science", title: "Data Science", projects: COMPANY_WORK.filter(project => project.category === "Data Science") },
];

export default function WorkPage() {
  return <WorkCollection scope="work" groups={groups} />;
}
