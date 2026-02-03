import { Wrapper } from "@/shared/ui/wrapper/ui/Wrapper";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./QuestionPage.module.css"
import { useGetQuestionsByIdQuery } from "@/entities/questions/api/questionsApi";
import { Icon } from "@/shared/ui/icons/ui/Icon";
import { useIsDesktop } from "@/shared/lib/breakpoints";
import { QuestionExpanding } from "@/features/questions-filters/ui/QuestionExpanding/ui/QuestionExpanding";
import { Sidebar } from "@/widgets/sidebar/Sidebar";

export const QuestionPage = () => {
   const isDesktopOrTablet = useIsDesktop();
   const { id } = useParams();
   const navigate = useNavigate();
   const { data: question } = useGetQuestionsByIdQuery(Number(id));
   console.log("question:", question);
  
   if (!question) return null;


    return (
      <>
        <div className={styles.link} onClick={() => navigate(-1)}>
          <Icon url="/icons/ArrowDownPurple.svg" w="24" h="24" rotate={90} />
          <p className={styles.linkText}>Назад</p>
        </div>
        <div className={styles.container}>
          <QuestionExpanding question={question} />
          {isDesktopOrTablet && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 30,
              }}
            >
              <Wrapper>
                <Sidebar question={question} />
              </Wrapper>
              <p>
                Автор:{" "}
                <span style={{ color: "#6A0BFF" }}>
                  {question.createdBy.username}
                </span>
              </p>
            </div>
          )}
        </div>
      </>
    );
}