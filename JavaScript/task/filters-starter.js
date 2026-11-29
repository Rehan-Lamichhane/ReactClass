// ============================================================================
//  filters.js  —  THE LOGIC 
// ----------------------------------------------------------------------------
//  app.js already reads the filter boxes for you and calls applyFilters().
//  It hands you an ARRAY of products; your job is to RETURN A NEW ARRAY.
//
//  RULES OF THE GAME
//    • Use .filter() / .sort() — never a manual for-loop unless you want to.
//    • Never change the original array. Return a new one every time.
//    • Each stub below currently just returns the list unchanged, so the page
//      already works — it simply shows everything. Replace each TODO and watch
//      that filter come to life.
//
//  TIP: implement them ONE AT A TIME. Save, look at the page, then do the next.
// ============================================================================


// 1) SEARCH — keep products whose name OR brand contains `query`.
//    Hint: lower-case both sides, then use .filter() + .includes()  (slides 9 & 27)
//    Remember to return ALL products when the box is empty.
export function filterBySearch(products, query) {
  // TODO: return only the products that match the search text.
  console.log("Products: ", products);
  console.log("Query: ", query);
  const filter_products = products.filter((p) => {
    return p.name.toLowerCase().includes(query.toLowerCase()) || p.brand.toLowerCase().includes(query.toLowerCase());
  })
  return filter_products;
}


// 2) CATEGORY — keep products whose category is inside the `categories` array.
//    `categories` looks like ["Headphones", "Earbuds"].
//    Hint: categories.includes(p.category)
//    If nothing is ticked (empty array), keep everything.
export function filterByCategory(products, categories) {
  // TODO: keep only products in one of the chosen categories.
  console.log("Products: ", products);
  console.log("Categories: ", categories);

  // for (let category of categories) {
  //   const filter_products = products.filter((p) => {
  //     return p.category.toLowerCase().includes(category.toLowerCase());
  //   })
  // }

  if(categories.length === 0) {
    return products;
  }
    const filter_category = products.filter((p) => {
    return categories.includes(p.category);
  })
  
  return filter_category;
}


// 3) PRICE — keep products whose price is between `min` and `max`.
//    Careful: min or max can be null (meaning "no limit on that side").
//    Hint: const low = min ?? 0;  const high = max ?? Infinity;
export function filterByPrice(products, min, max) {
  // TODO: keep only products inside the price range.
  console.log("Products: ", products);
  console.log("Min: ", min);
  console.log("Max: ", max);
  const low = min ?? 0;
  const high = max ?? Infinity;

  const filter_price = products.filter((p) => {
    return p.price >= low && p.price <= high;
  })
  return filter_price;
}


// 4) RATING — keep products rated `minRating` stars or higher.
//    If minRating is 0, that means "Any" → keep everything.
export function filterByRating(products, minRating) {
  // TODO: keep only products with rating >= minRating.
  console.log("Min rating: ", minRating);
  if(minRating === 0) {
    return products;
  }
  const filter_rating = products.filter((p) => {
    return p.rating >= minRating;
  })
  return filter_rating;
}


// 5) IN STOCK — when `inStockOnly` is true, keep only in-stock products.
//    Each product has a boolean p.inStock.
export function filterInStock(products, inStockOnly) {
  // TODO: if the toggle is on, drop out-of-stock products.
  console.log("In stock only: ", inStockOnly);
  if(!inStockOnly) {
    return products;
  }
  const filter_inStock = products.filter((p) => {
      return p.inStock === true;
    })
    return filter_inStock;
}


// 6) SORT — return a NEW array sorted by `sortBy`.
//    ⚠️ sort() MUTATES, so copy FIRST:  const copy = [...products];  (slides 14 & 15)
//    sortBy is one of: "price-asc", "price-desc", "rating", "name", "featured".
//    Hints:  numbers → (a, b) => a.value - b.value
//            text    → (a, b) => a.name.localeCompare(b.name)
export function sortProducts(products, sortBy) {
  // TODO: copy the array, then sort it based on sortBy.
  console.log("Sort by: ", sortBy);
  const copy = [...products];
  if(sortBy === "price-asc") {
    copy.sort((a, b) => a.price - b.price);
  } else if(sortBy === "price-desc") {
    copy.sort((a, b) => b.price - a.price);
  } else if(sortBy === "rating") {
    copy.sort((a, b) => b.rating - a.rating);
  } else if(sortBy === "name") {
    copy.sort((a, b) => a.name.localeCompare(b.name));
  } else if(sortBy === "featured") {
    copy.sort((a, b) => b.reviews - a.reviews);
  }
  return copy;
}


// 7) APPLY ALL — pass the list through every filter, one after another.
//    This one is already wired for you once the functions above work.
//    Read it top-to-bottom: each line hands its result to the next (a pipeline).
export function applyFilters(products, criteria) {
  let result = products;
  result = filterBySearch(result, criteria.search);
  result = filterByCategory(result, criteria.categories);
  result = filterByPrice(result, criteria.minPrice, criteria.maxPrice);
  result = filterByRating(result, criteria.minRating);
  result = filterInStock(result, criteria.inStockOnly);
  result = sortProducts(result, criteria.sortBy);
  return result;
}
