import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    /** Visual style variant */
    variant?: 'primary' | 'secondary';
    /** What background color to use */
    backgroundColor?: string;
    /** How large should the button be? */
    size?: 'small' | 'default' | 'full-width';
    /** Button contents */
    label: string;
    /** Button type from HTML */
    type?: 'button' | 'reset' | 'submit';
}

export const Button = ({
    type = 'button',
    variant = 'secondary',
    size = 'default',
    backgroundColor,
    label,
    className,
    style,
    ...props
}: ButtonProps) => {
    const variantClass = styles[`button--${variant}`];
    const mergedStyle = backgroundColor ? { ...style, backgroundColor } : style;

    return (
        <button
            type={type}
            className={[styles.button, styles[`button--${size}`], variantClass, className].filter(Boolean).join(' ')}
            style={mergedStyle}
            {...props}
        >
            {label}
        </button>
    );
};
