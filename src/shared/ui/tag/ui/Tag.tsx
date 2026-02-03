import type { QuestionType } from '@/entities/questions/model/questionApiTypes';
import { Icon } from '../../icons/ui/Icon';
import styles from './Tag.module.css';

type Props = {
  content: QuestionType | string,
  onSelect: () => void,
  isActive: boolean | string,
}

export const Tag = ({content, onSelect, isActive}: Props) => {
   const isQuestion =
     typeof content === "object" && content !== null && "title" in content;
  const text = isQuestion ? content.title : content;
  const imageSrc = isQuestion ? content.imageSrc : undefined;

    return (
      <button className={`${styles.tag} ${isActive ? styles.tagActive : ''}`} onClick={onSelect}>
        {imageSrc && <Icon url={imageSrc} w="20" h="20" />}
        {text}
      </button>
    );
}