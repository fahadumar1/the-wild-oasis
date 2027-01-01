import { createContext, useContext } from "react";

const TableContext = createContext();
const Table = ({ children, columns }) => {
  return (
    <TableContext.Provider value={{ columns }}>
      <div
        className="rounded-[7px] border border-gray-200 bg-gray-50 text-2xl"
        role="table"
      >
        {children}
      </div>
    </TableContext.Provider>
  );
};
const Header = ({ children }) => {
  const { columns } = useContext(TableContext);
  return (
    <header
      className="text- grid border-b border-gray-100 bg-white px-10 py-6 text-sm font-semibold tracking-wide text-gray-600 uppercase"
      role="row"
      style={{ gridTemplateColumns: columns }}
    >
      {children}
    </header>
  );
};
const Row = ({ children }) => {
  const { columns } = useContext(TableContext);
  return (
    <div
      className="relative grid items-center gap-y-9 border-b border-gray-100 px-8 py-5 last:border-b-0"
      role="row"
      style={{ gridTemplateColumns: columns }}
    >
      {children}
    </div>
  );
};
const Body = ({ data, render }) => {
  if (!data.length) return <Empty>No data to show at the moment</Empty>;
  return <div className="my-[0.4rem]">{data.map(render)}</div>;
};
const Footer = ({ children }) => {
  return (
    <footer className="flex justify-center border-t border-gray-200 bg-white p-[1.2rem] [&:not(:has(*))]:hidden">
      {children}
    </footer>
  );
};
const Empty = ({ children }) => {
  return <p className="m-5 text-center text-base font-medium">{children}</p>;
};
Table.Header = Header;
Table.Row = Row;
Table.Body = Body;
Table.Footer = Footer;
export default Table;
