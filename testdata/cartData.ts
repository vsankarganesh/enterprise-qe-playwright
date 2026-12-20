export interface CartProduct {
    id: "P1" | "P2" | "P3";
    name: string;
    price: string;
}

export const cartProducts: Record<CartProduct["id"], CartProduct> = {
    P1: {
        id: "P1",
        name: "Sauce Labs Backpack",
        price: "$29.99"
    },
    P2: {
        id: "P2",
        name: "Sauce Labs Bike Light",
        price: "$9.99"
    },
    P3: {
        id: "P3",
        name: "Sauce Labs Bolt T-Shirt",
        price: "$15.99"
    }
};
