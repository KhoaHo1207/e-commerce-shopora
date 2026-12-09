import type { Order } from "@/types";

export const orders = [
  {
    id: "order_01",
    createdAt: "2026-11-02T09:15:00.000Z",
    updatedAt: "2026-11-06T09:15:00.000Z",
    userId: "user_02",
    totalPrice: 103.8,
    orderedItems: JSON.stringify([
      { productId: "prod_01", title: "Kids Graphic Tee", qty: 2, price: 24 },
      {
        productId: "prod_03",
        title: "Oxford Button Shirt",
        qty: 1,
        price: 55.8,
      },
    ]),
    status: "delivered",
  },
  {
    id: "order_02",
    createdAt: "2026-11-08T14:40:00.000Z",
    updatedAt: "2026-11-12T14:40:00.000Z",
    userId: "user_03",
    totalPrice: 108.8,
    orderedItems: JSON.stringify([
      { productId: "prod_07", title: "Silk Midi Dress", qty: 1, price: 108.8 },
    ]),
    status: "delivered",
  },
  {
    id: "order_03",
    createdAt: "2026-11-14T06:22:00.000Z",
    updatedAt: "2026-11-18T06:22:00.000Z",
    userId: "user_04",
    totalPrice: 223.2,
    orderedItems: JSON.stringify([
      { productId: "prod_05", title: "Wool Overcoat", qty: 1, price: 151.2 },
      { productId: "prod_06", title: "Slim Chino Trousers", qty: 1, price: 72 },
    ]),
    status: "shipped",
  },
  {
    id: "order_04",
    createdAt: "2026-11-19T18:05:00.000Z",
    updatedAt: "2026-11-21T18:05:00.000Z",
    userId: "user_05",
    totalPrice: 68.4,
    orderedItems: JSON.stringify([
      { productId: "prod_09", title: "Ribbed Knit Top", qty: 2, price: 34.2 },
    ]),
    status: "paid",
  },
  {
    id: "order_05",
    createdAt: "2026-11-23T11:48:00.000Z",
    updatedAt: "2026-11-23T12:10:00.000Z",
    userId: "user_07",
    totalPrice: 82.8,
    orderedItems: JSON.stringify([
      { productId: "prod_10", title: "Satin Camisole", qty: 1, price: 42 },
      {
        productId: "prod_02",
        title: "Denim Kids Overalls",
        qty: 1,
        price: 40.8,
      },
    ]),
    status: "pending",
  },
  {
    id: "order_06",
    createdAt: "2026-11-26T03:33:00.000Z",
    updatedAt: "2026-11-27T03:33:00.000Z",
    userId: "user_08",
    totalPrice: 54,
    orderedItems: JSON.stringify([
      { productId: "prod_04", title: "Linen Weekend Shirt", qty: 1, price: 54 },
    ]),
    status: "cancelled",
  },
  {
    id: "order_07",
    createdAt: "2026-11-29T16:17:00.000Z",
    updatedAt: "2026-12-02T16:17:00.000Z",
    userId: "user_09",
    totalPrice: 156,
    orderedItems: JSON.stringify([
      { productId: "prod_08", title: "Tailored Blazer", qty: 1, price: 156 },
    ]),
    status: "shipped",
  },
  {
    id: "order_08",
    createdAt: "2026-12-02T08:55:00.000Z",
    updatedAt: "2026-12-04T08:55:00.000Z",
    userId: "user_03",
    totalPrice: 96,
    orderedItems: JSON.stringify([
      { productId: "prod_01", title: "Kids Graphic Tee", qty: 1, price: 24 },
      { productId: "prod_06", title: "Slim Chino Trousers", qty: 1, price: 72 },
    ]),
    status: "paid",
  },
  {
    id: "order_09",
    createdAt: "2026-12-05T21:09:00.000Z",
    updatedAt: "2026-12-06T21:09:00.000Z",
    userId: "user_05",
    totalPrice: 151.2,
    orderedItems: JSON.stringify([
      { productId: "prod_05", title: "Wool Overcoat", qty: 1, price: 151.2 },
    ]),
    status: "pending",
  },
  {
    id: "order_10",
    createdAt: "2026-12-07T13:26:00.000Z",
    updatedAt: "2026-12-08T13:26:00.000Z",
    userId: "user_02",
    totalPrice: 164.6,
    orderedItems: JSON.stringify([
      {
        productId: "prod_03",
        title: "Oxford Button Shirt",
        qty: 1,
        price: 55.8,
      },
      { productId: "prod_07", title: "Silk Midi Dress", qty: 1, price: 108.8 },
    ]),
    status: "paid",
  },
] satisfies Order[];
