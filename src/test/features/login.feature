Feature: Login 

Scenario: Valid login test
    Given user is on login page
    When user enters user credentials
    |username|JoeEazzy    |
    |password|Password001!|
    Then user is logged in as 'JoeEazzy' 