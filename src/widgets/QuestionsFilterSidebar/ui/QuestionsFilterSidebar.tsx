import { useAppSelector } from '@/app/store';
import styles from './QuestionsFilterSidebar.module.css'
import { Search } from '@/features/questions-filters/ui/Search/Search';
import { SpecializationFilter } from '@/features/questions-filters/ui/Specializations/SpecializationFilter';
import { SkillsFilter } from '@/features/questions-filters/ui/Skills/SkillsFilter';
import { ComplexityFilter } from '@/features/questions-filters/ui/Complexity/ComplexityFilter';
import { RatingFilter } from '@/features/questions-filters/ui/Rating/RatingFilter';
import { useIsDesktop } from '@/shared/lib/breakpoints';

interface QuestionsFilterSidebarProps {
  isOpen?: boolean;
  setIsOpen?: (isOpen: boolean) => void;
}

export const QuestionsFilterSidebar = ({
  isOpen,
  setIsOpen,
}: QuestionsFilterSidebarProps) => {
  const isDesktopOrTablet = useIsDesktop();
  const queryState = useAppSelector((state) => state.filters);
  console.log("queryState:", queryState);

  const handleClose = () => {
    if (setIsOpen) {
      setIsOpen(false);
    }
  };

  if (isDesktopOrTablet) {
    return (
      <div className={styles.container}>
        <Search />
        <SpecializationFilter queryState={queryState} />
        <SkillsFilter queryState={queryState} />
        <ComplexityFilter queryState={queryState} />
        <RatingFilter queryState={queryState} />
      </div>
    );
  }

  if (!isOpen) {
    return null;
  }

  return (
    <div className={styles.containerMobile}>
      <div
        style={{ display: "flex", justifyContent: "end", alignItems: "center" }}
      >
        <button
          onClick={handleClose}
          style={{
            paddingBottom: 3,
            width: 28,
            height: 28,
            color: "red",
            border: "1px solid red",
            borderRadius: "50%",
          }}
        >
          x
        </button>
      </div>
      <Search />
      <SpecializationFilter queryState={queryState} />
      <SkillsFilter queryState={queryState} />
      <ComplexityFilter queryState={queryState} />
      <RatingFilter queryState={queryState} />
    </div>
  );
};