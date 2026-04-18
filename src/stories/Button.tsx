import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    /** Is this the principal call to action on the page? */
    primary?: boolean;
    /** What background color to use */
    backgroundColor?: string;
    /** How large should the button be? */
    size?: 'small' | 'default' | 'full-width';
    /** Button contents */
    label: string;
}

/** Primary UI component for user interaction */
export const Button = ({
    primary = false,
    size = 'default',
    backgroundColor,
    label,
    className,
    style,
    ...props
}: ButtonProps) => {
    const mode = primary ? styles['button--primary'] : styles['button--secondary'];
    const mergedStyle = backgroundColor ? { ...style, backgroundColor } : style;

    return (
        <button
            type="button"
            className={[styles.button, styles[`button--${size}`], mode, className].filter(Boolean).join(' ')}
            style={mergedStyle}
            {...props}
        >
            {label}
        </button>
    );
};
