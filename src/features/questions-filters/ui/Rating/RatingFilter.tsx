import { useAppDispatch } from "@/app/store";
import styles from "./RatingFilter.module.css";
import { setFilters } from "../../model/filterSlice";
import type { QueryState } from "@/entities/questions/model/questionApiTypes";
import { Tag } from "@/shared/ui/tag/ui/Tag";

interface Props {
  queryState: QueryState;
}

export const RatingFilter = ({ queryState }: Props) => {
  const ratingVariants = [1, 2, 3, 4, 5];
  const current = queryState.rate ?? [];
  const dispatch = useAppDispatch();

  function handleClick(el: number){
    const next = current.includes(el)
      ? current.filter((ratingItem) => ratingItem !== el)
      : [...current, el];

    dispatch(setFilters({ rate: next }));
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label className={styles.title}>Рейтинг</label>
      <div style={{ display: "flex", gap: 8 }}>
        {ratingVariants.map((el, ind) => {
          const active = queryState.rate?.includes(el);

          return (
            <Tag
              key={ind}
              content={String(el)}
              onSelect={() => handleClick(el)}
              isActive={active ? true : false}
            />
          )
        })}
      </div>
    </div>
  );
};

 // <div className={styles.rating}>
    //   <p className={styles.text}>Рейтинг</p>
    //   <div className={styles.ratingButtons}>
    //     {ratingVariants.map((variant, index) => (
    //       <Button
    //         variant="secondary"
    //         size="small"
    //         key={index}
    //         classCustom={queryState.rate?.includes(variant) ? "active" : ""}
    //         onClick={() => {
    //           const current = queryState.rate ?? [];

    //           const next = current.includes(variant)
    //             ? current.filter((ratingItem) => ratingItem !== variant)
    //             : [...current, variant];

    //           dispatch(setFilters({ rate: next }));
    //         }}
    //       >
    //         {variant}
    //       </Button>
    //     ))}
    //   </div>
    // </div>