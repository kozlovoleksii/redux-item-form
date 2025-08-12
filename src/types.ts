export type Item = {
  id?: string;
  name: string;
  amount: number;
  price: number;
};

export type ItemFormState = {
  id?: string;
  name: string;
  amount: number | undefined;
  price: number | undefined;
};

export type Errors = { name?: string; amount?: string; price?: string };

export type Items = Item[];
