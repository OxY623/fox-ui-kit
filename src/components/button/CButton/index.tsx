import { Button, Tooltip, type ButtonProps, type TooltipProps } from 'antd';
import clsx from 'clsx';
import React, { useState } from 'react';

export interface CButtonProps extends ButtonProps {
  /** Текст или настройки всплывающей подсказки прямо на кнопке */
  tooltip?: React.ReactNode | TooltipProps;
  /** Мягкий фирменный стиль кнопки или статус */
  tone?: 'default' | 'soft' | 'success' | 'warning';
  /** Включить тактильное «вдавливание» при клике (по умолчанию true) */
  tactile?: boolean;
}

const toneClasses: Record<NonNullable<CButtonProps['tone']>, string> = {
  default: '',
  soft: 'bg-primary-200/60 text-primary-700 border-transparent hover:!bg-primary-200 hover:!text-primary-800',
  success: '!bg-emerald-600 !text-white !border-emerald-600 hover:!bg-emerald-500',
  warning: '!bg-amber-500 !text-white !border-amber-500 hover:!bg-amber-400',
};

const CButton = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, CButtonProps>(
  (props, ref) => {
    const {
      className,
      tooltip,
      tone = 'default',
      tactile = true,
      loading,
      onClick,
      disabled,
      ...propsRest
    } = props;

    // Внутренний стейт для автоматического спиннера при async onClick
    const [autoLoading, setAutoLoading] = useState(false);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement & HTMLAnchorElement>) => {
      if (!onClick) return;
      const result = onClick(e) as unknown;

      // Если onClick вернул Promise (асинхронная функция), сами включаем loading до её завершения
      if (result && typeof (result as Promise<unknown>).then === 'function') {
        setAutoLoading(true);
        (result as Promise<unknown>).finally(() => {
          setAutoLoading(false);
        });
      }
    };

    const isBusy = loading ?? autoLoading;

    const buttonNode = (
      <Button
        ref={ref}
        loading={isBusy}
        disabled={disabled}
        onClick={handleClick}
        className={clsx(
          'inline-flex items-center justify-center',
          tactile && !disabled && 'active:scale-[0.97] transition-transform duration-150',
          toneClasses[tone],
          className,
        )}
        {...propsRest}
      />
    );

    // Если передан tooltip — аккуратно оборачиваем кнопку (работает даже когда кнопка disabled!)
    if (tooltip) {
      const tooltipProps: TooltipProps =
        typeof tooltip === 'object' && tooltip !== null && !React.isValidElement(tooltip)
          ? (tooltip as TooltipProps)
          : { title: tooltip as React.ReactNode };

      return (
        <Tooltip {...tooltipProps}>
          {/* span нужен, чтобы Tooltip в браузере срабатывал даже на disabled-кнопке */}
          <span className="inline-flex">{buttonNode}</span>
        </Tooltip>
      );
    }

    return buttonNode;
  },
);

CButton.displayName = 'CButton';

export default CButton;
