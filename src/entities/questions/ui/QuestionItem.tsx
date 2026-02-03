import { useState } from "react";
import styles from './QuestionItem.module.css'
import { Icon } from "@/shared/ui/icons/ui/Icon";
import type { QuestionType } from "../model/questionApiTypes";
import { Link } from "react-router-dom";

interface Props {
  question: QuestionType;
}

export const QuestionItem = ({ question }: Props) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div style={{ borderBottom: "1px solid #E8E8E8" }}>
      <div className={styles.item} onClick={() => setIsActive(!isActive)}>
        <div>{question.title}</div>
        <Icon
          url="/icons/ArrowDownPurple.svg"
          w="24"
          h="24"
          rotate={isActive ? 180 : 0}
        />
      </div>
      {isActive && (
        <div>
          <div className={styles.info}>
            <div className={styles.infoText}>
              Рейтинг: <p className={styles.infoNumber}>{question.rate}</p>
            </div>
            <div className={styles.infoText}>
              Сложность:{" "}
              <p className={styles.infoNumber}>{question.complexity}</p>
            </div>
          </div>
          <div
            className={styles.question__text}
            dangerouslySetInnerHTML={{
              __html: question.shortAnswer,
            }}
          />
          <Link to={`/question/${question.id}`}>
            <p>Подробнее</p>
          </Link>
        </div>
      )}
    </div>
  );
};