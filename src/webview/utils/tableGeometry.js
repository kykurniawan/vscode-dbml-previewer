/**
 * Rendered height of a table node, matching TableHeaderNode's layout.
 * @param {Object} data - tableHeader node data
 * @returns {Number} Height in pixels
 */
export const getTableHeight = ({ columnCount = 0, checksCount = 0, indexesCount = 0 }) => {
  const headerHeight = 42;
  const columnHeight = 30;
  const tablePadding = 8;
  const footerHeight = 32;

  return headerHeight
    + (columnCount * columnHeight)
    + (tablePadding * 2)
    + (checksCount > 0 ? footerHeight : 0)
    + (indexesCount > 0 ? footerHeight : 0);
};
