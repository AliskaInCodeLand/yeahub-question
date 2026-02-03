import styles from './ResponsiveContainer.module.css'

type Props = {
  position?: string
  children: React.ReactNode;
};

export const Container = ({ position, children }: Props) => {
  return (
    <div
      className={`${position === "space-between" ? styles.splitPosition : styles.container}`}
    >
      {children}
    </div>
  );
};
