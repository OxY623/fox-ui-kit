import React from 'react'
import { Modal } from 'antd'
import { ModalProps } from 'antd/lib/modal'
import CustomSpace from '../../disposition/FlexSpace'
import { styled } from 'styled-components'

const SModal = styled(Modal)`
  .ant-modal-content {
    border-radius: 0.5rem !important;
  }

  .ant-modal-content .ant-modal-header {
    border-top-left-radius: 0.5rem !important;
    border-top-right-radius: 0.5rem !important;
  }
`

export declare type FormModalProps = ModalProps & {
  title?: React.ReactNode
  titleClassName?: string
  titleIcon?: React.ComponentType<any>
  titleIconClassName?: string
}
const FormModal: React.FC<FormModalProps> = (props) => {
  // explose props
  const {
    title,
    titleClassName,
    titleIcon,
    titleIconClassName,
    centered,
    keyboard,
    children,
    okButtonProps,
    cancelButtonProps,
    maskClosable,
    ...propsRest
  } = props
  return (
    <SModal
      centered={centered ?? true}
      keyboard={keyboard ?? false}
      maskClosable={maskClosable ?? false}
      title={
        <CustomSpace className='items-center'>
          {titleIcon &&
            React.createElement(titleIcon, {
              className: titleIconClassName
            })}
          <span
            className={
              titleClassName ??
              (titleClassName === undefined ? 'font-semibold text-xl' : '')
            }
          >
            {title}
          </span>
        </CustomSpace>
      }
      okButtonProps={
        okButtonProps ?? {
          className: 'rounded-full'
        }
      }
      cancelButtonProps={
        cancelButtonProps ?? {
          className: 'rounded-full'
        }
      }
      {...propsRest}
    >
      {children}
    </SModal>
  )
}

export default FormModal
