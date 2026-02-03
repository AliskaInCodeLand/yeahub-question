import type { SkillsType } from "@/entities/skills/model/skillsType";
import type { SpecializationsType } from "@/entities/specializations/model/specializationTypes";

export type QuestionsType = {
  data: QuestionType[];
  total: number;
  limit: number;
};

export type QuestionType = {
  id: number;
  keywords: string[];
  title: string;
  description: string;
  shortAnswer: string;
  longAnswer: string;
  imageSrc?: string;
  rate: number;
  complexity: number;
  createdBy: createdBy;
  questionSkills: SkillsType[];
  questionSpecializations: SpecializationsType[];
};

export type createdBy = {
  id: string,
  username: string
}

export type QueryState = {
  currentPage: number;
  limit: number;
  complexity?: number[] | null;
  rate?: number[] | null;
  questionSkills?: number[] | null;
  questionSpecializations?: number[] | null;
  title?: string | null;
};

