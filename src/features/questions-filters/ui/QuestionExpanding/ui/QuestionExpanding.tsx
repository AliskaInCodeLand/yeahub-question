import styles from "./QuestionExpanding.module.css";
import questionImage from "../../../../../shared/assets/images/questionImage.svg";
import type { QuestionType } from "@/entities/questions/model/questionApiTypes";
import { useExpandContent } from "../hook/useExpandContent";


interface Props {
  question: QuestionType
}

export const QuestionExpanding = ({ question }: Props) => {
  const { contentRef, open, canExpand, toggle } = useExpandContent();

  return (
    <div className={styles.question}>
      <div className={styles.title}>
        <img src={questionImage} alt="Question" className={styles.titleImg} />
        <div>
          <h1 className={styles.titleItem}>{question.title}</h1>
          <p className={styles.titleDescription}>{question.description}</p>
        </div>
      </div>

      <div className={styles.shortAnswer}>
        <h3 className={styles.shortAnswerTitle}>Краткий ответ</h3>
        <div
          className={styles.shortAnswerText}
          dangerouslySetInnerHTML={{
            __html: question.shortAnswer,
          }}
        ></div>
      </div>

      <div
        ref={contentRef}
        className={open ? styles.longAnswerFull : styles.longAnswer}
      >
        <h3 className={styles.longAnswerTitle}>Развёрнутый ответ</h3>
        <div
          className={styles.longAnswerText}
          dangerouslySetInnerHTML={{
            __html: question.longAnswer,
          }}
        >
        </div>
      </div>
      {canExpand && (
        <div className={styles.moreInfo}>
          <p className={styles.moreInfoText} onClick={toggle}>
            {open ? "Скрыть" : "Развернуть"}
          </p>
        </div>
      )}
    </div>
  );
};
