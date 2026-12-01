import { Button } from "antd";
import { ButtonProps } from "antd/lib/button";
import clsx from "clsx";
import React from "react";

export declare type CButtonProps = ButtonProps & {};

// Сохраняем API и ref кнопки AntD, добавляя общие классы Tailwind проекта.
const CButton = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  CButtonProps
>((props, ref) => {
  const { children, className, ...propsRest } = props;
  return (
    <Button ref={ref} className={clsx([className, "inline-flex items-center justify-center"])} {...propsRest}>
      {children}
    </Button>
  );
});

export default CButton;
