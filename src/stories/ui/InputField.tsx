import { useId } from 'react';
import { Input, type InputProps } from './Input';
import styles from './InputField.module.css';

type InputFieldState = NonNullable<InputProps['state']>;

export interface InputFieldProps extends Omit<InputProps, 'id' | 'aria-describedby' | 'aria-invalid' | 'className'> {
    /** Label displayed above the input */
    label: string;
    /** Optional helper copy shown below the field */
    helperText?: string;
    /** Optional error copy; forces the field into error state */
    errorText?: string;
    /** Optional id to connect label and field */
    id?: string;
    /** Wrapper class for the field container */
    className?: string;
    /** Optional class for the underlying input element */
    inputClassName?: string;
}

export const InputField = ({
    id,
    label,
    helperText,
    errorText,
    state = 'default',
    fullWidth = true,
    required = false,
    className,
    inputClassName,
    ...props
}: InputFieldProps) => {
    const generatedId = useId();
    const inputId = id ?? `input-field-${generatedId}`;
    const helperId = helperText ? `${inputId}-helper` : undefined;
    const errorId = errorText ? `${inputId}-error` : undefined;
    const describedBy = [errorId, helperId].filter(Boolean).join(' ') || undefined;
    const resolvedState: InputFieldState = errorText ? 'error' : state;

    const wrapperClassNames = [
        styles.field,
        fullWidth ? styles['field--fullWidth'] : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={wrapperClassNames}>
            <label className={styles.label} htmlFor={inputId}>
                <span>{label}</span>
                {required ? <span className={styles.requiredMark}>*</span> : null}
            </label>
            <Input
                {...props}
                id={inputId}
                required={required}
                fullWidth={fullWidth}
                className={inputClassName}
                state={resolvedState}
                aria-describedby={describedBy}
                aria-invalid={resolvedState === 'error' || undefined}
            />
            {errorText ? (
                <p className={styles.errorText} id={errorId}>
                    {errorText}
                </p>
            ) : null}
            {helperText ? (
                <p className={styles.helperText} id={helperId}>
                    {helperText}
                </p>
            ) : null}
        </div>
    );
};
