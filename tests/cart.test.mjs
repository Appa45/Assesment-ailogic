import test from "node:test";
import assert from "node:assert/strict";
import { addProduct, calculateTotals, changeQuantity } from "../app/cart/model.ts";
import { products } from "../app/catalog.ts";

test("duplicate additions merge and totals reflect current quantities", () => {
  const items = [];
  assert.deepEqual(calculateTotals(items), { quantity: 0, amount: 0 });
  addProduct(items, products[0]);
  addProduct(items, products[0]);
  addProduct(items, products[1]);
  assert.equal(items.length, 2);
  assert.deepEqual(calculateTotals(items), { quantity: 3, amount: 8997 });
  changeQuantity(items, 1, 1);
  assert.deepEqual(calculateTotals(items), { quantity: 4, amount: 11496 });
  changeQuantity(items, 1, -1);
  changeQuantity(items, 2, -1);
  assert.deepEqual(calculateTotals(items), { quantity: 3, amount: 8997 });
});
