# Image Credits & Local Asset Registry

> **Status:** Automated downloading from Unsplash/Pexels/Pixabay photo pages was blocked by HTTP 401/403 in this environment. Per project rules, **no unrelated photos, illustrations, or AI images were substituted**; components render neutral token-styled tiles with the item/shop name until the verified files below are placed in `/public/images/` and `available: true` is set in `/lib/images.ts`.

## File Requirements
- Format: `.webp` or optimised `.jpg` (`<= 250 KB`, max width `1200px`)
- Source: Download directly from the photo page on Unsplash, Pexels, or Pixabay (no hotlinking, no brand logos/identifiable people).

## Missing Images Checklist (50 Total)

| Group | Slug | Target Path | Source Search Page | Status |
| :--- | :--- | :--- | :--- | :--- |
| Hero | `kirana-hero` | `/public/images/hero/kirana-hero.webp` | https://unsplash.com/s/photos/indian-grocery | Missing |
| Staples | `basmati-rice` | `/public/images/products/basmati-rice.webp` | https://unsplash.com/s/photos/basmati-rice | Missing |
| Staples | `wheat-flour-atta` | `/public/images/products/wheat-flour-atta.webp` | https://unsplash.com/s/photos/flour | Missing |
| Staples | `sugar` | `/public/images/products/sugar.webp` | https://unsplash.com/s/photos/sugar | Missing |
| Staples | `tea-leaves` | `/public/images/products/tea-leaves.webp` | https://unsplash.com/s/photos/tea-leaves | Missing |
| Staples | `toor-dal` | `/public/images/products/toor-dal.webp` | https://unsplash.com/s/photos/lentils | Missing |
| Staples | `moong-dal` | `/public/images/products/moong-dal.webp` | https://unsplash.com/s/photos/lentils | Missing |
| Staples | `chana-dal` | `/public/images/products/chana-dal.webp` | https://unsplash.com/s/photos/lentils | Missing |
| Staples | `besan-flour` | `/public/images/products/besan-flour.webp` | https://unsplash.com/s/photos/chickpea-flour | Missing |
| Staples | `poha-flakes` | `/public/images/products/poha-flakes.webp` | https://unsplash.com/s/photos/flattened-rice | Missing |
| Staples | `cooking-oil` | `/public/images/products/cooking-oil.webp` | https://unsplash.com/s/photos/cooking-oil | Missing |
| Staples | `salt` | `/public/images/products/salt.webp` | https://unsplash.com/s/photos/salt | Missing |
| Staples | `turmeric-powder` | `/public/images/products/turmeric-powder.webp` | https://unsplash.com/s/photos/turmeric-powder | Missing |
| Staples | `red-chilli-powder` | `/public/images/products/red-chilli-powder.webp` | https://unsplash.com/s/photos/chilli-powder | Missing |
| Staples | `jeera-cumin` | `/public/images/products/jeera-cumin.webp` | https://unsplash.com/s/photos/cumin-seeds | Missing |
| Vegetables | `onion` | `/public/images/products/onion.webp` | https://unsplash.com/s/photos/red-onion | Missing |
| Vegetables | `potato` | `/public/images/products/potato.webp` | https://unsplash.com/s/photos/potato | Missing |
| Vegetables | `tomato` | `/public/images/products/tomato.webp` | https://unsplash.com/s/photos/tomato | Missing |
| Vegetables | `spinach` | `/public/images/products/spinach.webp` | https://unsplash.com/s/photos/spinach | Missing |
| Vegetables | `cauliflower` | `/public/images/products/cauliflower.webp` | https://unsplash.com/s/photos/cauliflower | Missing |
| Vegetables | `okra-bhindi` | `/public/images/products/okra-bhindi.webp` | https://unsplash.com/s/photos/okra | Missing |
| Vegetables | `carrot` | `/public/images/products/carrot.webp` | https://unsplash.com/s/photos/carrot | Missing |
| Vegetables | `green-chilli` | `/public/images/products/green-chilli.webp` | https://unsplash.com/s/photos/green-chili | Missing |
| Vegetables | `coriander` | `/public/images/products/coriander.webp` | https://unsplash.com/s/photos/coriander | Missing |
| Fruits | `banana` | `/public/images/products/banana.webp` | https://unsplash.com/s/photos/banana | Missing |
| Fruits | `apple` | `/public/images/products/apple.webp` | https://unsplash.com/s/photos/apple | Missing |
| Fruits | `orange` | `/public/images/products/orange.webp` | https://unsplash.com/s/photos/orange | Missing |
| Fruits | `pomegranate` | `/public/images/products/pomegranate.webp` | https://unsplash.com/s/photos/pomegranate | Missing |
| Fruits | `papaya` | `/public/images/products/papaya.webp` | https://unsplash.com/s/photos/papaya | Missing |
| Fruits | `mango` | `/public/images/products/mango.webp` | https://unsplash.com/s/photos/mango | Missing |
| Dairy | `milk` | `/public/images/products/milk.webp` | https://unsplash.com/s/photos/milk | Missing |
| Dairy | `curd-dahi` | `/public/images/products/curd-dahi.webp` | https://unsplash.com/s/photos/yogurt | Missing |
| Dairy | `paneer` | `/public/images/products/paneer.webp` | https://unsplash.com/s/photos/paneer | Missing |
| Categories | `cat-rice-grains`, `cat-atta-flour`, `cat-dal-pulses`, `cat-sugar-tea`, `cat-oil-ghee`, `cat-spices`, `cat-vegetables`, `cat-fruits`, `cat-dairy` | `/public/images/categories/<slug>.webp` | Unsplash category searches | Missing |
| Shops | `shop-sharma`, `shop-fatima`, `shop-gupta`, `shop-reddy`, `shop-agarwal`, `shop-joshi`, `shop-verma`, `shop-kothari` | `/public/images/shops/<slug>.webp` | Unsplash grocery store searches | Missing |
