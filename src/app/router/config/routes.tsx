import { AppLayout } from "@/app/layouts";
import { QuestionPage } from "@/pages/QuestionPage/ui/QuestionPage";
import { QuestionsPage } from "@/pages/QuestionsPage/ui/QuestionsPage";
import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <QuestionsPage /> },
      { path: "/question/:id", element: <QuestionPage/> },
    ],
  },
]);

export default router;