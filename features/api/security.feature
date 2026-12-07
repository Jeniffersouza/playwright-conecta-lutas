@security
Feature: Access control
  Only logged-in users may change data. A request without a token must get 401.

  Requirement: RNF Segurança (original project doc)

  These scenarios never create data. They send an empty body or an id that
  does not exist. A protected endpoint checks the token first and answers 401
  before reading the body. An unprotected endpoint skips that check and
  answers with another error, such as 400 (invalid body) or 404 (not found),
  which proves the bug.

  @API-ENROL-01
  Scenario Outline: <action> without a token is rejected
    When I send <method> <path> without a token
    Then the response status is 401

    Examples:
      | action                  | method | path                       |
      | Enrolling               | POST   | /api/Inscricao/1/inscrever |
      | Generating the brackets | POST   | /api/Chave/1/gerar-chave   |

  # Known bug: the championship endpoints have no [Authorize].
  @SEC-01 @bug @fail
  Scenario Outline: Championship cannot be <action> without a token
    When I send <method> <path> without a token
    Then the response status is 401

    Examples:
      | action  | method | path              |
      | created | POST   | /Campeonato       |
      | edited  | PUT    | /Campeonato/999999 |
      | deleted | DELETE | /Campeonato/999999 |

  # Known bug: these endpoints have no [Authorize].
  @SEC-02 @bug @fail
  Scenario Outline: <item> cannot be created without a token
    When I send POST <path> without a token
    Then the response status is 401

    Examples:
      | item        | path                     |
      | A sport     | /api/Esporte             |
      | A belt      | /api/Graduacao           |
      | An academy  | /api/Academia/cadastrar  |
      | A teacher   | /api/Professor/cadastrar |
      | A category  | /api/Categoria           |
