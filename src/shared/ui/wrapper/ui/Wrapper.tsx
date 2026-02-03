import styles from "./ResponsiveWrapper.module.css";

type Props = {
  children: React.ReactNode;
};

export const Wrapper = ({children }: Props) => {
  return <div className={styles.wrapper}>{children}</div>;
};
