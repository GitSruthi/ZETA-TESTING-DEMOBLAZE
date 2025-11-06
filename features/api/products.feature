Feature: Product and Cart API Validation

  @api
  Scenario: Fetch all products (no filters)
    When I fetch all products
    Then the response status should be 200
    And each product should have id, name and price

  # @api
  # Scenario: Filter products by category
  #   When I fetch products by category "electronics"
  #   Then the response status should be 200
  #   And all returned products should have category "electronics"

  # @api
  # Scenario: Add valid product to cart
  #   When I add product with id 101 to cart
  #   Then the response status should be 201
  #   And the response should contain productId 101 and quantity 1

  # @api
  # Scenario: Add product to cart without auth token
  #   When I try to add product with id 101 without token
  #   Then the response status should be 401
  #   And the error message should contain "Missing or invalid token"

  # @api
  # Scenario: Checkout with empty cart
  #   When I checkout with an empty cart
  #   Then the response status should be 400
  #   And the error message should contain "Cart is empty"
