@championship
Feature: Championships API
  Organisers create and manage championships through the API.
  Every championship created here is deleted at the end of the scenario.

  Requirement: RF Cadastro de campeonatos (original project doc)

  @smoke
  Scenario: Championships are listed
    When I request the list of championships
    Then the response status is 200
    And the response is a list

  @API-CHAMP-01
  Scenario: Championship can be created, read, updated and deleted
    When I create a championship named "Copa Teste API"
    Then the response status is 201
    When I request the championship
    Then the response status is 200
    And the championship name is "Copa Teste API"
    When I rename the championship to "Copa Teste API Editada"
    Then the response status is 204
    When I request the championship
    Then the championship name is "Copa Teste API Editada"
    When I delete the championship
    Then the response status is 204
    When I request the championship
    Then the response status is 404

  @API-CHAMP-02
  Scenario: Championship without required fields is rejected
    When I create a championship with no data
    Then the response status is 400
    And the response has errors for these fields:
      | Nome         |
      | SobreEvento  |
      | LocalEvento  |
      | MaxInscritos |
