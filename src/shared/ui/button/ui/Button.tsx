import clsx from "clsx";
import styles from './Button.module.css'

type ButtonProps = {
    children: React.ReactNode,
    onClick?: () => void,
    className:'primary' | 'secondary'
}

export const Button = ({ children, className }: ButtonProps) => {
  return <button className={clsx(styles[className])}>{children}</button>;
}; 
