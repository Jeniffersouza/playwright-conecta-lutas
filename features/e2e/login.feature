@login
Feature: Login
  As an athlete
  I want to log in and out
  So that only I can use my account

  Requirement: RNF Segurança (original project doc)

  @LOGIN-01
  Scenario: Athlete logs in with valid credentials
    Given an athlete account exists
    And I am on the login page
    When I log in with my email and password
    Then I am taken to my profile page
    And I see the user menu

  # Known bug: the API answers 401 "E-mail ou senha inválidos.",
  # but the login page shows no message at all.
  @LOGIN-02 @bug @fail
  Scenario: Login fails with a wrong password
    Given an athlete account exists
    And I am on the login page
    When I log in with my email and the password "Errada@123"
    Then I see the message "E-mail ou senha inválidos."
    And I stay on the login page

  @LOGIN-03
  Scenario: Login shows errors for empty fields
    Given I am on the login page
    When I submit the login form
    Then I see these errors:
      | Email é obrigatório. |
      | Senha é obrigatória. |
    And I stay on the login page

  @LOGIN-04
  Scenario: Athlete logs out
    Given an athlete account exists
    And I am logged in
    When I choose "Sair" in the user menu
    Then I am taken to the login page
    And I see the "Login" button
