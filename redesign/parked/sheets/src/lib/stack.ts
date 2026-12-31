// What I work with, and where: ids of the projects and jobs on this site. Same as the live
// site (frontend/src/content/site.ts on dev), plus Jello's MCP tools and POM from their repos.
export const STACK = [
  {
    name: 'Languages',
    tools: [
      { name: 'Rust', usedIn: ['jello', 'anchorate'] },
      { name: 'Python', usedIn: ['anchorate', 'anthology', 'pde', 'freelance'] },
      { name: 'C++', usedIn: ['jello', 'anthology'] },
      { name: 'TypeScript', usedIn: ['breader', 'jello', 'paribelle', 'pom', 'anchorate', 'freelance'] },
    ],
  },
  {
    name: 'Backend & Data',
    tools: [
      { name: 'Axum', usedIn: ['anchorate'] },
      { name: 'Tokio', usedIn: ['anchorate'] },
      { name: 'FastAPI', usedIn: ['anchorate', 'freelance'] },
      { name: 'gRPC', usedIn: ['pde'] },
      { name: 'PostgreSQL', usedIn: ['breader', 'paribelle', 'pom', 'anchorate', 'freelance'] },
      { name: 'SQLite', usedIn: ['dodo'] },
      { name: 'Redis', usedIn: ['breader', 'paribelle', 'anchorate', 'pde'] },
      { name: 'Kafka', usedIn: ['pde'] },
    ],
  },
  {
    name: 'AI & ML',
    tools: [
      { name: 'LangGraph', usedIn: ['anchorate'] },
      { name: 'MCP', usedIn: ['dodo', 'jello', 'paribelle'] },
      { name: 'RAG', usedIn: ['paribelle'] },
      { name: 'vLLM', usedIn: ['pde'] },
      { name: 'PyTorch', usedIn: ['pde', 'anthology'] },
      { name: 'CUDA', usedIn: ['anthology'] },
      { name: 'Triton', usedIn: ['anthology'] },
    ],
  },
  {
    name: 'Cloud & DevOps',
    tools: [
      { name: 'AWS', usedIn: ['anchorate', 'breader'] },
      { name: 'Docker', usedIn: ['breader', 'paribelle', 'pom', 'anchorate', 'pde', 'freelance'] },
      { name: 'Kubernetes', usedIn: ['anchorate', 'pde'] },
      { name: 'Terraform', usedIn: ['pde'] },
      { name: 'GitHub Actions', usedIn: ['anchorate', 'breader'] },
      { name: 'OpenTelemetry', usedIn: ['pde'] },
      { name: 'Prometheus', usedIn: ['pde'] },
      { name: 'Grafana', usedIn: ['pde'] },
    ],
  },
];

export function usedIn(tool: string | undefined): string[] | undefined {
  const tools = STACK.flatMap((group) => group.tools);
  return tools.find((known) => known.name === tool)?.usedIn;
}
