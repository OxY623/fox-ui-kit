import React from 'react'
import { Form, Modal, type FormProps, type ModalFuncProps } from 'antd'
import type { Store } from 'antd/lib/form/interface'

export declare type PromptConfirmProps = {
  title: React.ReactNode
  trigger: React.ReactNode
  formProps?: Omit<FormProps, 'form'>
  confirmProps?: ModalFuncProps
  initialValues?: any
  onSubmit?: (values: Store) => boolean | Promise<boolean>
}

const PromptConfirm: React.FC<PromptConfirmProps> = React.forwardRef<
  HTMLDivElement,
  PromptConfirmProps
>((props, ref) => {
  const [form] = Form.useForm()

  function showConfirm() {
    // explode confirm props
    const {
      title,
      centered,
      maskClosable,
      content,
      onOk,
      ...confirmPropsRest
    } = props.confirmProps ?? {}

    Modal.confirm({
      title: title ?? props.title,
      centered: centered ?? true,
      maskClosable: maskClosable ?? false,
      content: (
        <Form form={form} {...props.formProps}>
          {content}
        </Form>
      ),
      onOk: () => {
        return new Promise(async (resolve, reject) => {
          try {
            const values = await form.validateFields()

            // parent submit
            if (props.onSubmit) {
              // submit form data
              const r = await props.onSubmit(values)

              // parent process
              if (onOk) onOk()

              // end promise
              if (r) resolve(r)
              else reject()
            }

            // parent process
            if (onOk) onOk()

            // end promise
            resolve(true)
          } catch (error) {
            reject(error)
          }
        })
      },
      ...confirmPropsRest
    })
  }
  return React.createElement(
    'div',
    {
      ref: ref,
      onClick: () => {
        showConfirm()
      }
    },
    props.trigger
  )
})

export default PromptConfirm
