import type { SkillCategoryGroup } from '@/types/skill';

export const SKILLS: SkillCategoryGroup[] = [
  {
    category: 'language',
    skills: [
      { name: 'Java (SE)', category: 'language', proficiency: 'core' },
      { name: 'TypeScript', category: 'language', proficiency: 'proficient' },
      { name: 'Python', category: 'language', proficiency: 'proficient' },
      { name: 'C#', category: 'language', proficiency: 'agentic' },
    ],
  },
  {
    category: 'framework',
    skills: [
      { name: 'Spring Boot', category: 'framework', proficiency: 'core' },
      { name: 'Angular', category: 'framework', proficiency: 'familiar' },
      { name: 'React', category: 'framework', proficiency: 'familiar' },
      { name: 'adSCAILE', category: 'framework', proficiency: 'proficient' },
      { name: 'FastAPI', category: 'framework', proficiency: 'agentic' },
      { name: 'SQLAlchemy', category: 'framework', proficiency: 'agentic' },
      { name: 'Pydantic', category: 'framework', proficiency: 'agentic' },
      { name: '.NET', category: 'framework', proficiency: 'agentic' },
      { name: 'Godot', category: 'framework', proficiency: 'agentic' },
    ],
  },
  {
    category: 'infrastructure',
    skills: [
      { name: 'Docker', category: 'infrastructure', proficiency: 'proficient' },
      { name: 'Kubernetes', category: 'infrastructure', proficiency: 'familiar' },
      { name: 'MySQL', category: 'infrastructure', proficiency: 'proficient' },
      { name: 'ArcGIS Enterprise', category: 'infrastructure', proficiency: 'proficient' },
      { name: 'AWS', category: 'infrastructure', proficiency: 'familiar' },
      { name: 'PostgreSQL', category: 'infrastructure', proficiency: 'agentic' },
      { name: 'PostGIS', category: 'infrastructure', proficiency: 'agentic' },
      { name: 'pgvector', category: 'infrastructure', proficiency: 'agentic' },
      { name: 'Redis', category: 'infrastructure', proficiency: 'agentic' },
      { name: 'Apache Kafka', category: 'infrastructure', proficiency: 'agentic' },
    ],
  },
  {
    category: 'tool',
    skills: [
      { name: 'Claude Code', category: 'tool', proficiency: 'core' },
      { name: 'Claude', category: 'tool', proficiency: 'core' },
      { name: 'AI Agents', category: 'tool', proficiency: 'core' },
      { name: 'OpenCode', category: 'tool', proficiency: 'proficient' },
      { name: 'Agentic Coding', category: 'tool', proficiency: 'proficient' },
      { name: 'Cesium', category: 'tool', proficiency: 'familiar' },
      { name: 'OpenLayers', category: 'tool', proficiency: 'familiar' },
    ],
  },
  {
    category: 'methodology',
    skills: [
      { name: 'Data Spaces', category: 'methodology', proficiency: 'proficient' },
      { name: 'Requirements Engineering (IREB)', category: 'methodology', proficiency: 'proficient' },
    ],
  },
  {
    category: 'quality-assurance',
    skills: [
      { name: 'Software Testing (ISTQB)', category: 'quality-assurance', proficiency: 'proficient' },
      { name: 'Testcontainers', category: 'quality-assurance', proficiency: 'agentic' },
      { name: 'k6', category: 'quality-assurance', proficiency: 'agentic' },
      { name: 'xUnit', category: 'quality-assurance', proficiency: 'agentic' },
      { name: 'pytest', category: 'quality-assurance', proficiency: 'agentic' },
    ],
  },
];
