import React, { useState } from 'react';

// Reusable InputField Component
export interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    helperText?: string;
    errorMessage?: string;
    invalid?: boolean;
    variant?: 'filled' | 'outlined' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    clearable?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
    label,
    helperText,
    errorMessage,
    invalid,
    variant = 'outlined',
    size = 'md',
    clearable,
    ...props
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const isInvalid = invalid || !!errorMessage;

    let baseClasses = 'transition-all duration-300 ease-in-out w-full rounded-lg focus:outline-none font-inter';
    let variantClasses = '';
    switch (variant) {
        case 'filled':
            variantClasses = 'bg-gray-100 dark:bg-slate-700 border-2 border-transparent focus:border-blue-500 dark:focus:border-sky-400';
            break;
        case 'outlined':
            variantClasses = 'bg-transparent border-2 border-gray-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-sky-400';
            break;
        case 'ghost':
            variantClasses = 'bg-transparent border-b-2 border-gray-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-sky-400';
            break;
    }

    let sizeClasses = '';
    switch (size) {
        case 'sm':
            sizeClasses = 'py-1 px-3 text-sm';
            break;
        case 'md':
            sizeClasses = 'py-2 px-4 text-base';
            break;
        case 'lg':
            sizeClasses = 'py-3 px-5 text-lg';
            break;
    }

    const inputClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${
        isInvalid ? 'border-red-500 dark:border-red-400' : ''
    } ${props.disabled ? 'cursor-not-allowed opacity-60' : ''}`;

    const handleClear = () => {
        if (props.onChange) {
            props.onChange({
                target: { value: '' }
            } as React.ChangeEvent<HTMLInputElement>);
        }
    };

    return (
        <div className="flex flex-col gap-1.5 font-inter">
            {label && (
                <label className="text-sm font-medium text-gray-700 dark:text-slate-300">{label}</label>
            )}
            <div className="relative">
                <input
                    className={inputClasses}
                    {...props}
                    aria-invalid={isInvalid}
                    aria-label={label}
                    onFocus={(e) => {
                        setIsFocused(true);
                        props.onFocus?.(e);
                    }}
                    onBlur={(e) => {
                        setIsFocused(false);
                        props.onBlur?.(e);
                    }}
                />
                {clearable && props.value && props.value.toString().length > 0 && !props.disabled && (
                    <button
                        type="button"
                        onClick={handleClear}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300 transition-colors duration-200"
                        aria-label="Clear input"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/>
                        </svg>
                    </button>
                )}
            </div>
            {helperText && !isInvalid && (
                <p className="text-sm text-gray-500 dark:text-slate-400">{helperText}</p>
            )}
            {errorMessage && isInvalid && (
                <p className="text-sm text-red-500 dark:text-red-400">{errorMessage}</p>
            )}
        </div>
    );
};

export default InputField;