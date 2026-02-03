import type { QuestionType } from '@/entities/questions/model/questionApiTypes';
import styles from './Sidebar.module.css'
import { Tag } from '@/shared/ui/tag/ui/Tag';

interface Props {
  question: QuestionType;
}

export const Sidebar = ({ question }: Props) => {
    console.log("question: ", question);
    const skillsList = question.questionSkills;
    const keywordsList = question.keywords.map(el => el[0].toUpperCase()+el.split('').splice(1).join('') );

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div className={styles.info}>
          <div className={styles.infoText}>
            Рейтинг: <p className={styles.infoNumber}>{question.rate}</p>
          </div>
          <div className={styles.infoText}>
            Сложность:{" "}
            <p className={styles.infoNumber}>{question.complexity}</p>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <label className={styles.title}>Навыки</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {skillsList.map((el) => (
              <Tag
                key={el.id}
                content={el}
                onSelect={() => ""}
                isActive={true}
              />
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <label className={styles.title}>Ключевые слова:</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {keywordsList.map((el) => (
              <p key={el} style={{color:"#6A0BFF"}}>#{el}</p>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
