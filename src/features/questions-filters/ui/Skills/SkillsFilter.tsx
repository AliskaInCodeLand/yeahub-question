import type { QueryState } from '@/entities/questions/model/questionApiTypes';
import styles from './SkillsFilter.module.css';
import { useAppDispatch } from '@/app/store';
import { useGetSkillsQuery } from '@/entities/skills/api/skillsApi';
import { setFilters } from '../../model/filterSlice';
import { Tag } from '@/shared/ui/tag/ui/Tag';
import { useState } from 'react';

interface Props {
  queryState: QueryState;
}

export const SkillsFilter = ({ queryState }: Props) => {
    const dispatch = useAppDispatch();
    const [limit, setLimit] = useState(10);
    const { data: skills} =
        useGetSkillsQuery(limit);
    const skillsList = skills?.data ?? [];   
    const current = queryState?.questionSkills ?? [];

    function handleClick(elId: number){
        const next = current.includes(elId)
          ? current.filter((id) => id !== elId)
          : [...current, elId];

        dispatch(setFilters({ questionSkills: next }));
    }

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label className={styles.title}>Навыки</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {skillsList.map((el) => {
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
        {limit === 10 ? (
          <p className={styles.moreOption} onClick={() => setLimit(20)}>
            Посмотреть все
          </p>
        ) : (
          <p className={styles.moreOption} onClick={() => setLimit(10)}>
            Скрыть
          </p>
        )}
      </div>
    </>
  );
};