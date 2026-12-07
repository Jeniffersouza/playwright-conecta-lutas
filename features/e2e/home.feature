@smoke
Feature: Home page
  The home page welcomes visitors and lists the upcoming championships.

  Scenario: Home page loads
    Given I am on the home page
    Then I see the heading "Bem-vindo ao Conecta Lutas"
    And I see the heading "Próximos Campeonatos"
