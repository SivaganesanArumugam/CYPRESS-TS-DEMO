export interface Address {
    street: string;
    city: string;
    postcode: string;
    country: string;
}

export interface Customer {
    firstName: string;
    lastName: string;
    email: string;
    address: Address
}

export interface Item {
    id: number;
    name: string;
    quantity: number
    price: number
}

export interface Payment {
    method: string;
    status: string
}

export interface Order {
    orderId: "string";
    customer: Customer;
    items: Item[];
    payment: Payment
}