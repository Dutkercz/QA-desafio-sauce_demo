import LoginPage from "../pages/LoginPage";

describe("Login", () => {
  it("exibe o catálogo após o login válido", () => {
    LoginPage.fazerLogin();

    cy.location("pathname").should("eq", "/inventory.html");
    cy.get('[data-test="title"]').should("have.text", "Products");
    cy.contains(
      '[data-test="inventory-item-name"]',
      "Sauce Labs Backpack",
    ).should("be.visible");
  });

  it("exibe uma mensagem de erro para um usuário bloqueado", () => {
    LoginPage.fazerLogin("locked");

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Sorry, this user has been locked out.");
    cy.location("pathname").should("eq", "/");
  });

  it("exibe uma mensagem de credenciais inválidas quando a senha está incorreta", () => {
    LoginPage.fazerLogin("standard", "wrong");

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and(
        "contain.text",
        "Username and password do not match any user in this service",
      );
    cy.location("pathname").should("eq", "/");
  });

  it("exige o nome de usuário quando o campo está vazio", () => {
    cy.visit("/");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Username is required");
    cy.location("pathname").should("eq", "/");
  });

  it("exige a senha quando o campo está vazio", () => {
    cy.visit("/");
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Password is required");
    cy.location("pathname").should("eq", "/");
  });
});
