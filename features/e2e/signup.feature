@signup
Feature: Athlete signup
  As a visitor
  I want to create an athlete account
  So that I can enrol in championships

  Requirement: RF Cadastro de atletas e academias (original project doc)

  Background:
    Given I am on the signup page

  @SIGNUP-01
  Scenario: Athlete signs up with valid data
    When I fill in the signup form with valid data
    And I submit the signup form
    Then I see the message "Atleta cadastrado com sucesso!"
    And I am taken to the login page

  # Known bug: the form says the academy is optional, but the database column
  # AcademiaId does not accept null, so the API answers 500. The user account is
  # still created, without an athlete, and the email can no longer be used.
  @SIGNUP-04 @bug @fail
  Scenario: Athlete signs up without an academy
    When I fill in the signup form with valid data
    And I clear the "Academia (opcional)" field
    And I submit the signup form
    Then I see the message "Atleta cadastrado com sucesso!"
    And I am taken to the login page

  @SIGNUP-02
  Scenario: Signup shows errors for empty required fields
    When I submit the signup form
    Then I see these errors:
      | Nome completo é obrigatório.      |
      | Email é obrigatório.              |
      | Senha é obrigatória.              |
      | Data de nascimento é obrigatória. |
      | CPF é obrigatório.                |
      | Sexo é obrigatório.               |
      | Graduação é obrigatória.          |
      | Esporte é obrigatório.            |
      | Peso é obrigatório.               |
    And I stay on the signup page

  @SIGNUP-03
  Scenario: Signup fails when the passwords do not match
    When I fill in the signup form with valid data
    And I type "Diferente@123" in the "Confirma Senha" field
    And I submit the signup form
    Then I see these errors:
      | As senhas não coincidem. |
    And I stay on the signup page
