@regression
Feature: SauceDemo Login

  As a registered user
  I want to login to SauceDemo
  So that I can view products

  @smoke
  Scenario: Login with valid credentials
    Given I am on the SauceDemo login page
    When I log in with valid credentials
    Then I should see the products page

  #Scenario: Login with invalid credentials
   # Given I am on the SauceDemo login page
    #When I log in with username "locked_out_user" and password "wrong_password"
    #Then I should see a login error message