import type { ChangeEvent, InputHTMLAttributes } from 'react';
import styles from './Input.module.css';

type InputState = 'default' | 'success' | 'error';
type InputSize = 'small' | 'default';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
    /** Validation state */
    state?: InputState;
    /** Visual size variant */
    size?: InputSize;
    /** Stretch input to full available width */
    fullWidth?: boolean;
    /** Fires with parsed string value after onChange */
    onValueChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
    /**  */
}

export const Input = ({
    state = 'default',
    size = 'default',
    fullWidth = false,
    className,
    onChange,
    onValueChange,
    'aria-invalid': ariaInvalid,
    ...props
}: InputProps) => {
    const invalid = Boolean(ariaInvalid) || state === 'error';
    const inputClassNames = [
        styles.input,
        styles[`input--${size}`],
        styles[`input--${state}`],
        fullWidth ? styles['input--fullWidth'] : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        onChange?.(event);
        onValueChange?.(event.target.value, event);
    };

    return (
        <input
            className={inputClassNames}
            aria-invalid={invalid || undefined}
            onChange={handleChange}
            {...props}
        />
    );
};
