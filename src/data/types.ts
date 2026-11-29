export type LoginCase = {
  id: string;            // short unique name, used in the test title
  username: string;
  password: string;
  expectedError: string;
};


export type Product = {
  id: string;     // short unique name for the test title
  name: string;   // exactly as shown on the page
  price: string;  // as shown on the page, e.g. "$29.99"
};


