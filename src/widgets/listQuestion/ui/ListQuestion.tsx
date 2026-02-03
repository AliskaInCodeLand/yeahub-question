import styles from "./ListQuestion.module.css";
import { QuestionItem } from '@/entities/questions/ui/QuestionItem';
import type { QuestionsType } from "@/entities/questions/model/questionApiTypes";
import { PaginationQuestion } from "@/features/questions-filters/ui/PaginationQuestion/PaginationQuestion";

interface Props {
  questions?: QuestionsType;
}

export const ListQuestion = ({ questions }: Props) => {
  const questionsList = questions?.data ?? [];
  return (
    <>
      <h1 className={styles.title}>Вопросы</h1>
      {questionsList.map((question) => (
        <QuestionItem key={question.id} question={question} />
      ))}
      <PaginationQuestion
        total={questions?.total}
        limit={questions?.limit}
      ></PaginationQuestion>
    </>
  );
};