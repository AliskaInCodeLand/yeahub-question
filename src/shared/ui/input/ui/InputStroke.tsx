import Input from "antd/es/input/Input";
import styles from "./InputStroke.module.css";
import { Icon } from "../../icons/ui/Icon";

type Props = {
  text: string;
  setText: (value: React.SetStateAction<string>) => void;
};

export const InputStroke = ({text, setText}: Props) => {

    return (
      <Input
        type='text'
        size="large"
        placeholder="Введите запрос..."
        className={styles.input}
        value={text}
        onChange={(e) => setText(e.target.value)}
        prefix={
          <Icon
            url="/icons/Search.svg"
            w="20"
            h="20"
          />
        }
      />
    );
}