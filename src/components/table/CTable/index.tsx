import { Table } from "antd";
import { TableProps } from "antd/lib/table";
import clsx from "clsx";
import React from "react";
import { styled } from "styled-components";

const STable = styled(Table<any>)`
  .ant-table-thead > tr > th {
    background-color: transparent;
    border-color: #f3f4f6;
    border-bottom-width: 4px;
  }
`;

export declare type CTableProps = TableProps<any> & {};

const CTable: React.FC<CTableProps> = (props) => {
  const { children, pagination, className, ...propsRest } = props;
  return (
    <STable
      className={clsx([className, "mb-6"])}
      pagination={{ ...pagination, hideOnSinglePage: true }}
      {...propsRest}
    >
      {children}
    </STable>
  );
};

export default CTable;
