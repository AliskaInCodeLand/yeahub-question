import baseApi from "@/shared/api/baseApi";
import type { QueryState } from "../model/questionApiTypes";
import type { QuestionType } from "../model/questionApiTypes";

interface Response {
  data: QuestionType[];
  total: number;
  limit: number;
}

export const questionsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getQuestions: builder.query<Response, QueryState>({
      query: (queryState) => ({
        url: `questions/public-questions/`,
        params: {
          page: queryState.currentPage,
          limit: queryState.limit,
          complexity:
            queryState.complexity?.length === 0
              ? undefined
              : queryState.complexity,
          rate: queryState.rate?.length === 0 ? undefined : queryState.rate,
          skills:
            queryState.questionSkills?.length === 0
              ? undefined
              : queryState.questionSkills,
          specialization:
            queryState.questionSpecializations?.length === 0
              ? undefined
              : queryState.questionSpecializations,
          // title: queryState.title ?? undefined,
          title: queryState.title?.length === 0 ? undefined : queryState.title,
        },
      }),
    }),
    getQuestionsById: builder.query<QuestionType, number>({
      query: (id) => `questions/public-questions/${id}`,
    }),
  }),

  overrideExisting: false,
});

export const { useGetQuestionsQuery, useGetQuestionsByIdQuery } = questionsApi;