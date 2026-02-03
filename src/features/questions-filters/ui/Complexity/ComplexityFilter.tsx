import styles from "./ComplexityFilter.module.css";
import { useAppDispatch } from "@/app/store";
import { setFilters } from "../../model/filterSlice";
import type { QueryState } from "@/entities/questions/model/questionApiTypes";
import { Tag } from "@/shared/ui/tag/ui/Tag";

interface Props {
  queryState: QueryState;
}

const complexityMap: Record<string, number[]> = {
  "1-3": [1, 2, 3],
  "4-6": [4, 5, 6],
  "7-8": [7, 8],
  "9-10": [9, 10],
};

export const ComplexityFilter = ({ queryState }: Props) => {
  const dispatch = useAppDispatch();

  const current = queryState.complexity ?? [];

    function handleClick(group: number[], hasAll: boolean){
        const next = hasAll
        ? current.filter(
            (complexityItem) => !group.includes(complexityItem),
            )
        : [...current, ...group];

        dispatch(setFilters({ complexity: next }));
    }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label className={styles.title}>Уровень сложности</label>
      <div style={{ display: "flex", gap: 8 }}>
        {Object.keys(complexityMap).map((variant, index) => {
          const active = complexityMap[variant].every((value) =>
            queryState.complexity?.includes(value),
          );
          const group = complexityMap[variant];
          const hasAll = group.every((value) => current.includes(value));

          return (
            <Tag
              key={index}
              content={variant}
              onSelect={() => handleClick(group, hasAll)}
              isActive={active}
            />
          );
        })}
      </div>
    </div>
  );
};
