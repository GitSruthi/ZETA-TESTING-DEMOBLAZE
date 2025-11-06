Feature: Demoblaze End to End flow

  @UserFlow 
  Scenario: Validate a newly created user can place an order
    Given I open the Demoblaze homepage
    When I sign up and log in with newly created credentials
    When I navigate to "Laptops" category
    When I select the first product from the list
    When I add the product to the cart
    Then I should see the product in the cart
    When I checkout with simulated payment

  # @InvalidLogin
  # Scenario: Invalid Login Attempt
  #   Given I open the Demoblaze homepage
  #   When I log in with Invalid credentials and see an error message

  # @RemoveProductFromCart
  # Scenario: Remove Product from Cart
  #   Given I open the Demoblaze homepage
  #   When I log in with valid credentials
  #   When I navigate to "Laptops" category
  #   When I select the first product from the list
  #   When I add the product to the cart
  #   Then I should see the product in the cart
  #   # Then I remove the product from the cart   \\ should fix this\\
  #   # Then I should not see the product in the cart \\should fix this\\

  #   @EmptyCartCheckout
  #   Scenario: User tries to checkout with empty cart
  # # demoblaze-- user is able to checkout using this website while the cart is empty
