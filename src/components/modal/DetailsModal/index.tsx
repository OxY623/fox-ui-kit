import { Button, Modal } from 'antd'
import { ModalProps } from 'antd/lib/modal'
import React from 'react'
import { styled } from 'styled-components'
import CustomSpace from '../../disposition/FlexSpace'

const SModal = styled(Modal)`
  .ant-modal-content {
    border-radius: 0.5rem !important;
  }

  .ant-modal-content .ant-modal-header {
    border-top-left-radius: 0.5rem !important;
    border-top-right-radius: 0.5rem !important;
  }
`

export declare type DetailsModalProps = ModalProps & {
  title?: React.ReactNode
  titleClassName?: string
  titleIcon?: React.ComponentType<any>
  titleIconClassName?: string
}
const DetailsModal: React.FC<DetailsModalProps> = (props) => {
  // explose props
  const {
    title,
    titleClassName,
    titleIcon,
    titleIconClassName,
    okText,
    centered,
    keyboard,
    children,
    footer,
    ...propsRest
  } = props
  return (
    <SModal
      centered={centered ?? true}
      keyboard={keyboard ?? false}
      title={
        <CustomSpace className='items-center'>
          {titleIcon &&
            React.createElement(titleIcon, {
              className: titleIconClassName
            })}
          <span className={titleClassName}>{title}</span>
        </CustomSpace>
      }
      footer={
        footer ?? (
          <div>
            <Button
              onClick={props.onOk}
              className='rounded-full'
              type='primary'
            >
              {okText ?? 'Ok'}
            </Button>
          </div>
        )
      }
      {...propsRest}
    >
      {children}
    </SModal>
  )
}

export default DetailsModal
