@auth
Feature: Login and signup API
  The API gives a token to registered athletes and refuses everyone else.

  Requirements: RNF Segurança · RF Cadastro de atletas e academias (original project doc)

  Background:
    Given an athlete account exists

  @API-AUTH-01
  Scenario: Login returns a token for valid credentials
    When I log in through the API with my email and the password "Teste@123"
    Then the response status is 200
    And the response has a JWT token

  @API-AUTH-02
  Scenario: Login with a wrong password is rejected
    When I log in through the API with my email and the password "Errada@123"
    Then the response status is 401
    And the response message is "E-mail ou senha inválidos."

  @API-SIGNUP-01
  Scenario: Signup fails with an email that is already registered
    When I sign up through the API again with the same email
    Then the response status is 409
    And the response message is "E-mail já cadastrado."
