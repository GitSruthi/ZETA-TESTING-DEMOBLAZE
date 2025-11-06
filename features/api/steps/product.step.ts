import { When, Then } from '@wdio/cucumber-framework';
import { expect } from 'chai';
import Ajv from 'ajv';
import { getProducts, getProductsByCategory, addProductToCart, checkout } from '../../../support/apiClient';
import fs from 'fs';
import path from 'path';

let response: any;

When(/^I fetch all products$/, async () => {
  response = await getProducts();
});

Then(/^the response status should be (\d+)$/, async (statusCode: number) => {
  expect(response.status).to.equal(statusCode);
});

Then(/^each product should have id, name and price$/, async () => {
  const ajv = new Ajv();
  const schema = JSON.parse(fs.readFileSync(path.join(__dirname, '../../schemas/productSchema.json'), 'utf-8'));
  const validate = ajv.compile(schema);
  const valid = validate(response.data.data);
  expect(valid, JSON.stringify(validate.errors)).to.be.true;
});

When(/^I fetch products by category "(.*)"$/, async (category: string) => {
  response = await getProductsByCategory(category);
});

Then(/^all returned products should have category "(.*)"$/, async (category: string) => {
  const allMatch = response.data.data.every((item: any) => item.category === category);
  expect(allMatch).to.be.true;
});

When(/^I add product with id (\d+) to cart$/, async (productId: number) => {
  response = await addProductToCart(productId);
});

Then(/^the response should contain productId (\d+) and quantity (\d+)$/, async (productId: number, quantity: number) => {
  expect(response.data.productId).to.equal(productId);
  expect(response.data.quantity).to.equal(quantity);
});

When(/^I try to add product with id (\d+) without token$/, async (productId: number) => {
  response = await addProductToCart(productId, '');
});

Then(/^the error message should contain "(.*)"$/, async (message: string) => {
  expect(response.data.message).to.include(message);
});

When(/^I checkout with an empty cart$/, async () => {
  response = await checkout();
});
