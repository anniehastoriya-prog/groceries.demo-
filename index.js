/**
 * @typedef Item
 * @property {number} id - this item's ID
 * @property {string} name - name of this item
 * @property {number} price - price of this item
 * @property {string} category - the food group this item belongs to
 * @property {number} quantity - number of this item in inventory
 */

/**
 * @type {Item[]}
 * You can use this example array to test your functions.
 */
const INVENTORY = [
  { id: 1, name: "apple", price: 1.75, category: "fruit", quantity: 100 },
  { id: 3, name: "banana", price: 0.25, category: "fruit", quantity: 137 },
  { id: 5, name: "orange", price: 1.0, category: "fruit", quantity: 10 },
  { id: 91, name: "broccoli", price: 3.0, category: "vegetable", quantity: 67 },
  { id: 47, name: "carrots", price: 2.25, category: "vegetable", quantity: 94 },
  { id: 82, name: "milk", price: 5.75, category: "dairy", quantity: 90 },
  { id: 6, name: "cheddar", price: 4.0, category: "dairy", quantity: 63 },
  { id: 101, name: "sourdough", price: 5.5, category: "grains", quantity: 81 },
];

/**
 * @param {Item[]} items
 * @returns {number[]} ids of given items
 */

// we want to return an array of all the ids from all the items
function getIds(items) {
  const result = [];
  // this gets us through all of the items and how to get their ids. and then the push line of code puts the ids into a new array
  for (const item of items) {
    result.push(item.id);
  }
  return result;
}

/**
 * @param {Item[]} items
 * @returns {string[]} categories of given items
 */
// with this code we are returning a array of the category of items.
function getCategories(items) {
  return items.map((item) => item.category);
}

/**
 * Vendors often use SKUs (Stock Keeping Units) to manage their inventory.
 * SKU formats are not standardized, so for this exercise, we will use the format
 * "[id]#[name]#[name length]"
 *
 * For example, the SKU of `{id: 91, name: "broccoli"}` would be "91#broccoli#8"
 * @param {Item[]} items
 * @returns {string[]} SKUs of given items
 */
// in this one we want to grab some peices of information. for instance the ID, name and the namelength. but we also need the hashtags too.
function getSkus(items) {
  return items.map((item) => `${item.id}#${item.name}#${item.name.length}`);
}

/**
 * @param {Item[]} items
 * @returns {Item[]} all items in the "fruit" category
 */
//for this one we want an array that returns a category but one that only that has the fruits.
function getFruits(items) {
  const result = [];
  for (const item of items) {
    if (item.category === category) {
      result.push(item);
    }
  }
  return result;
}
console.log(getItemsByCategory(INVENTORY, "fruits"));
/**
 * @param {Item[]} items
 * @param {string} category
 * @returns {Item[]} all items in the given category
 */
function getItemsByCategory(items, category) {
  const result = [];
  for (const item of items) {
    if (item.category === category) {
      result.push(item);
    }
  }
  return result;
}
console.log(getItemsByCategory(INVENTORY, "dairy"));
console.log(getItemsByCategory(INVENTORY, "vegtable"));
/**
 * An item is considered "cheap" if its price is $2.50 or less.
 * @param {Item[]} items
 * @returns {Item[]} all cheap items
 */
// in this one to get the code, filter is the best because i want to get all the cheap items, especially if the price is $2.50 or less
function getCheapItems(items) {
  return items.filter((item) => item.price <= 2.5);
}

/**
 * @param {Item[]} items
 * @returns {number} the total quantity of all items given
 */
function countItems(items) {
  let result = 0;
  for (const item of items) {
    result += item.quantity;
  }
  return result;
}

/**
 * @param {Item[]} items
 * @returns {number} the cost of purchasing every single item
 */
function getTotalCost(items) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}

/**
 * @param {Item[]} items
 * @returns {Item} the item with the highest price
 */
function getMostExpensiveItem(items) {
  return items.reduce((acc, item) => (item.price > acc.price ? item : acc));
}
