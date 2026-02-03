import { useAppSelector } from "@/app/store";
import { Icon } from "@/shared/ui/icons/ui/Icon";
import { Tag } from "@/shared/ui/tag/ui/Tag";
import styles from './PaginationQuestion.module.css';
import { usePagination } from "./hook/usePagination";
import { getPaginationArray } from "./utils/paginationArray";

interface Props {
  total?: number;
  limit?: number;
}

export const PaginationQuestion = ({ total, limit }: Props) => {
  const currentPage = useAppSelector((state) => state.filters.currentPage);
  const { prevPage, nextPage, chooseCurrentPage } = usePagination();

  const totalButtons = total && limit ? Math.ceil(total / limit) : 0;
  const { paginationArray, start, end } = getPaginationArray(
    currentPage,
    totalButtons,
  );
  
  return (
    <div className={styles.pagination}>
      <button
        className={styles.paginationButtonArrow}
        disabled={currentPage === 1}
        onClick={() => prevPage()}
      >
        <Icon url="/icons/ArrowDownPurple.svg" w="24" h="24" rotate={90} />
      </button>

      <div className={styles.buttons}>
        {start > 1 && (
          <>
            <Tag
              key={1}
              content={"1"}
              onSelect={() => chooseCurrentPage(1)}
              isActive={true}
            />
            <span>...</span>
          </>
        )}

        {paginationArray.map((pageNumber, index) => (
          <Tag
            key={index}
            content={String(pageNumber)}
            onSelect={() => chooseCurrentPage(pageNumber)}
            isActive={pageNumber === currentPage}
          />
        ))}

        {end < totalButtons && (
          <>
            <span>...</span>
            <Tag
              key={totalButtons}
              content={String(totalButtons)}
              onSelect={() => chooseCurrentPage(totalButtons)}
              isActive={false}
            />
          </>
        )}
      </div>

      <button
        disabled={currentPage === totalButtons}
        onClick={() => nextPage()}
        className={styles.paginationButtonArrow}
      >
        <Icon url="/icons/ArrowDownPurple.svg" w="24" h="24" rotate={270} />
      </button>
    </div>
  );
};
