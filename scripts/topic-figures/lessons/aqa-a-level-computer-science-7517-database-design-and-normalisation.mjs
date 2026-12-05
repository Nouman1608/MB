// Third normal form result for the order form (revision notes 4.10.3). Table definitions copied from the notes.
import { C, svg, t, ctext, W, dbTable } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-database-design-and-normalisation';
export const keys = ['Customer', 'OrderLine', 'ProductCode', 'UnitPrice'];

const cust = dbTable(40, 120, 250, 'Customer', [{ n: 'CustomerID', pk: 1 }, { n: 'CustomerName' }, { n: 'CustomerAddress' }]);
const ord = dbTable(325, 120, 250, 'Order', [{ n: 'OrderNo', pk: 1 }, { n: 'OrderDate' }, { n: 'CustomerID', fk: 1 }]);
const prod = dbTable(610, 120, 250, 'Product', [{ n: 'ProductCode', pk: 1 }, { n: 'ProductName' }, { n: 'UnitPrice' }]);
const line = dbTable(325, 330, 250, 'OrderLine', [{ n: 'OrderNo', pk: 1, fk: 1 }, { n: 'ProductCode', pk: 1, fk: 1 }, { n: 'Quantity' }]);
let b = cust.svg + ord.svg + prod.svg + line.svg;
const ar = (d) => `<path d="${d}" fill="none" stroke="${C.rust}" stroke-width="3" marker-end="url(#ahR)"/>`;
b += ar('M325 243 H308 V175 H294');
b += ar('M450 330 V262');            // OrderLine.OrderNo -> Order
b += ar('M575 419 H735 V262');
b += ctext(W / 2, 526, 'Arrows run from a foreign key to the table whose key it refers to', { size: 17, fill: C.muted });
b += ctext(W / 2, 554, 'PK = primary key (bold, underlined), FK = foreign key. OrderLine has a composite key.', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-order-form-3nf',
  after: '## Worked example: an order form',
  svg: svg(W, 590, 'The order form in third normal form', b),
  alt: 'Four tables. Customer (CustomerID, CustomerName, CustomerAddress). Order (OrderNo, OrderDate, CustomerID). Product (ProductCode, ProductName, UnitPrice). OrderLine (OrderNo, ProductCode, Quantity) with the composite key OrderNo and ProductCode. Arrows run from Order.CustomerID to Customer, from OrderLine.OrderNo to Order and from OrderLine.ProductCode to Product.',
  caption: 'The order form normalised to 3NF: Customer, Order, Product and OrderLine, with primary and foreign keys marked.',
}];
