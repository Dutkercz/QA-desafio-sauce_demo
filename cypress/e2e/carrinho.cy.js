import LoginPage from "../pages/LoginPage";

function preencherDadosCheckout(cep = "01001-000") {
    cy.get('[data-test="firstName"]').type("Ana");
    cy.get('[data-test="lastName"]').type("Silva");
    if (cep) {
      cy.get('[data-test="postalCode"]').type(cep);
    }
}
  
function lerValorEmCentavos(texto) {
    const valor = texto.trim().match(/\$(\d+)\.(\d{2})$/);
    expect(valor, `valor monetário em "${texto}"`).to.not.be.null;
    const [, dolares, centavos] = valor;
    return Number(dolares) * 100 + Number(centavos);
}

describe("Carrinho e checkout", () => {
  beforeEach(() => {
    LoginPage.fazerLogin();
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  });

  it("mostra a mochila e a quantidade correta no carrinho", () => {
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "1");
    cy.get('[data-test="shopping-cart-link"]').click();

    cy.location("pathname").should("eq", "/cart.html");
    cy.get('[data-test="inventory-item"]')
      .should("have.length", 1)
      .within(() => {
        cy.get('[data-test="inventory-item-name"]').should(
          "have.text",
          "Sauce Labs Backpack",
        );
        cy.get('[data-test="item-quantity"]').should("have.text", "1");
      });
  });

  it("conclui o pedido e exibe a confirmação", () => {
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    preencherDadosCheckout();
    cy.get('[data-test="continue"]').click();

    cy.location("pathname").should("eq", "/checkout-step-two.html");
    cy.get('[data-test="inventory-item-name"]').should(
      "have.text",
      "Sauce Labs Backpack",
    );
    cy.get('[data-test="finish"]').click();

    cy.location("pathname").should("eq", "/checkout-complete.html");
    cy.get('[data-test="complete-header"]')
      .should("be.visible")
      .and("have.text", "Thank you for your order!");
  });
  it("atualiza o contador e mantém o produto correto após uma remoção", () => {
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "2");
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="inventory-item"]').should("have.length", 2);

    cy.get('[data-test="remove-sauce-labs-backpack"]').click();

    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "1");
    cy.get('[data-test="inventory-item"]').should("have.length", 1);
    cy.get('[data-test="inventory-item-name"]').should(
      "have.text",
      "Sauce Labs Bike Light",
    );
  });

  it("exige o CEP e permanece na primeira etapa do checkout", () => {
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    preencherDadosCheckout("");
    cy.get('[data-test="continue"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Postal Code is required");
    cy.location("pathname").should("eq", "/checkout-step-one.html");
  });

  it("volta ao carrinho com o produto ao cancelar a primeira etapa do checkout", () => {
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="cancel"]').click();

    cy.location("pathname").should("eq", "/cart.html");
    cy.get('[data-test="inventory-item"]').should("have.length", 1);
    cy.get('[data-test="inventory-item-name"]').should(
      "have.text",
      "Sauce Labs Backpack",
    );
  });
  

  it("calcula o subtotal e o total de um pedido com dois produtos", () => {
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();

    cy.get('[data-test="inventory-item-price"]')
      .should("have.length", 2)
      .then(($precos) => {
        const precosDoCarrinho = $precos
          .toArray()
          .map((elemento) => lerValorEmCentavos(elemento.textContent));
        const subtotalEsperado = precosDoCarrinho.reduce(
          (soma, preco) => soma + preco,
          0,
        );

        cy.get('[data-test="checkout"]').click();
        preencherDadosCheckout();
        cy.get('[data-test="continue"]').click();

        cy.location("pathname").should("eq", "/checkout-step-two.html");
        cy.get('[data-test="inventory-item"]').should("have.length", 2);
        cy.get('[data-test="subtotal-label"]')
          .invoke("text")
          .should((texto) => {
            expect(lerValorEmCentavos(texto), "subtotal").to.equal(
              subtotalEsperado,
            );
          });
        cy.get('[data-test="tax-label"]')
          .invoke("text")
          .then((texto) => {
            const imposto = lerValorEmCentavos(texto);

            cy.get('[data-test="total-label"]')
              .invoke("text")
              .should((total) => {
                expect(lerValorEmCentavos(total), "total com imposto").to.equal(
                  subtotalEsperado + imposto,
                );
              });
          });
      });
  });

  it("conclui uma compra com vários produtos", () => {
    const produtos = [
      {
        nome: "Sauce Labs Backpack",
        botao: "add-to-cart-sauce-labs-bolt-t-shirt",
      },
      {
        nome: "Sauce Labs Bike Light",
        botao: "add-to-cart-sauce-labs-bike-light",
      },
      {
        nome: "Sauce Labs Bolt T-Shirt",
        botao: "add-to-cart-sauce-labs-fleece-jacket",
      },
    ];
  
    produtos.forEach((produto) => {
      cy.get(`[data-test="${produto.botao}"]`).click();
    });
  
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "4");
    cy.get('[data-test="shopping-cart-link"]').click();
  
    cy.get('[data-test="inventory-item"]').should("have.length", 4);
  
    produtos.forEach((produto) => {
      cy.get('[data-test="inventory-item-name"]').should("contain", produto.nome);
    });
  
    cy.get('[data-test="checkout"]').click();
    preencherDadosCheckout();
    cy.get('[data-test="continue"]').click();
  
    cy.location("pathname").should("eq", "/checkout-step-two.html");
    cy.get('[data-test="inventory-item"]').should("have.length", 4);
  
    produtos.forEach((produto) => {
      cy.get('[data-test="inventory-item-name"]').should("contain", produto.nome);
    });
  
    cy.get('[data-test="finish"]').click();
  
    cy.location("pathname").should("eq", "/checkout-complete.html");
    cy.get('[data-test="complete-header"]')
      .should("be.visible")
      .and("have.text", "Thank you for your order!");
  });

});
