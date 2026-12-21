export type SkillCategory = 'language' | 'framework' | 'infrastructure' | 'tool' | 'methodology' | 'quality-assurance';

/**
 * `agentic`: used in projects built mainly through agentic (AI-assisted) development,
 * shown greyed out to keep it apart from hands-on experience.
 */
export type SkillProficiency = 'core' | 'proficient' | 'familiar' | 'agentic';

export interface Skill {
  name: string;
  category: SkillCategory;
  icon?: string;
  proficiency?: SkillProficiency;
  href?: string;
}

export interface SkillCategoryGroup {
  category: SkillCategory;
  skills: Skill[];
}
