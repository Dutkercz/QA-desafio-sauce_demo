import LoginPage from "../pages/LoginPage";

function lerValorEmCentavos(texto) {
const valor = texto.trim().match(/\$(\d+)\.(\d{2})$/);
expect(valor, `valor monetário em "${texto}"`).to.not.be.null;
const [, dolares, centavos] = valor;
return Number(dolares) * 100 + Number(centavos);
}

describe("Catálogo", () => {
    beforeEach(() => {
      LoginPage.fazerLogin();
    });
  
    it("exibe nos detalhes o mesmo nome e preço mostrados no catálogo", () => {
      cy.contains('[data-test="inventory-item"]', "Sauce Labs Backpack").then(
        ($produto) => {
          const nome = $produto.find('[data-test="inventory-item-name"]').text();
          const preco = $produto
            .find('[data-test="inventory-item-price"]')
            .text();
  
          expect(nome).to.equal("Sauce Labs Backpack");
          lerValorEmCentavos(preco);
          cy.wrap($produto).find('[data-test="inventory-item-name"]').click();
  
          cy.location("pathname").should("eq", "/inventory-item.html");
          cy.get('[data-test="inventory-item-name"]')
            .should("be.visible")
            .and("have.text", nome);
          cy.get('[data-test="inventory-item-price"]')
            .should("be.visible")
            .and("have.text", preco);
        },
      );
    });
  
    it("ordena todos os produtos do menor para o maior preço", () => {
      cy.get('[data-test="product-sort-container"]').select("lohi");
  
      cy.get('[data-test="inventory-item-price"]').should(($elementos) => {
        expect($elementos.length).to.be.greaterThan(1);
        const precos = $elementos
          .toArray()
          .map((elemento) => lerValorEmCentavos(elemento.textContent));
        const precosOrdenados = [...precos].sort((a, b) => a - b);
  
        expect(precos).to.deep.equal(precosOrdenados);
      });
    });
  });
  