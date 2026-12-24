interface IGithubProject {
  id: string;
  title: string;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
}

export default IGithubProject;
