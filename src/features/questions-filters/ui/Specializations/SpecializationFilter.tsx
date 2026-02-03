import { useAppDispatch } from "@/app/store";
import type { QueryState } from "@/entities/questions/model/questionApiTypes";
import { useGetSpecializationsQuery } from "@/entities/specializations/api/specializationsApi";
import { Tag } from "@/shared/ui/tag/ui/Tag";
import { useState } from "react";
import { setFilters } from "../../model/filterSlice";
import styles from './SpecializationFilter.module.css';

interface Props {
  queryState: QueryState;
}

export const SpecializationFilter = ({ queryState }: Props) => {
  const dispatch = useAppDispatch();

  const [limit, setLimit] = useState(5);
  const { data: specializations} =
    useGetSpecializationsQuery(limit);

  const specializationsList = specializations?.data ?? []
  const current = queryState?.questionSpecializations ?? [];

  function handleClick(elId: number){
    const next = current.includes(elId)
      ? current.filter((id) => id !== elId)
      : [...current, elId];

    dispatch(setFilters({ questionSpecializations: next }));
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label className={styles.title}>Специализация</label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {specializationsList.map((el) => {
          const active = current.includes(el.id);
          return (
            <Tag
              key={el.id}
              content={String(el)}
              onSelect={() => handleClick(el.id)}
              isActive={active}
            />
          );
        })}
      </div>
      {limit === 5 ? (
        <p className={styles.moreOption} onClick={() => setLimit(15)}>
          Посмотреть все
        </p>
      ) : (
        <p className={styles.moreOption} onClick={() => setLimit(5)}>
          Скрыть
        </p>
      )}
    </div>
  );
}