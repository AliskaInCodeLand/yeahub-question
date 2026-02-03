import { Wrapper } from "@/shared/ui/wrapper/ui/Wrapper";
import styles from "./QuestionsPage.module.css";
import { useIsDesktop } from "@/shared/lib/breakpoints";
import { ListQuestion } from "@/widgets/listQuestion/ui/ListQuestion";
import { QuestionsFilterSidebar } from "@/widgets/QuestionsFilterSidebar/ui/QuestionsFilterSidebar";
import { useAppSelector } from "@/app/store";
import { useGetQuestionsQuery } from "@/entities/questions/api/questionsApi";
import { useState } from "react";


export const QuestionsPage = () => {
  const isDesktopOrTablet = useIsDesktop();
  const queryState = useAppSelector((state) => state.filters);
  const { data: questions } = useGetQuestionsQuery(queryState);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className={styles.container}>
        <Wrapper>
          {questions?.data.length === 0 ? (
            <p className={styles.falseFilters}>
              Вопросы по заданным фильтрам отсутствуют.
            </p>
          ) : (
            <ListQuestion
              questions={questions}
            ></ListQuestion>
          )}
        </Wrapper>
        {isDesktopOrTablet && (
          <Wrapper>
            <QuestionsFilterSidebar />
          </Wrapper>
        )}

        {!isDesktopOrTablet && (
          <>
            {!isOpen && (
              <button
                className={styles.burgerButton}
                onClick={() => setIsOpen(true)}
                aria-label="Открыть фильтры"
              >
                ☰
              </button>
            )}
            {isOpen && (
              <div className={styles.mobileOverlay}>
                <QuestionsFilterSidebar isOpen={isOpen} setIsOpen={setIsOpen} />
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};