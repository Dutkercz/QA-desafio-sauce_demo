class LoginPage{
    elements = {
        user: () => cy.get('[data-test="username"]'),
        password: () => cy.get('[data-test="password"]'),
        button: () => cy.get('[data-test="login-button"]')
    }


    fazerLogin(tipoUsuario = "standard", tipoPassword = "default") {
        cy.fixture("login.json").then((data) => {
        const username = data.usernames[tipoUsuario];
        const password = data.passwords[tipoPassword]
    
        cy.visit("/");
        this.elements.user().type(username);
        this.elements.password().type(password);
        this.elements.button().click();
    });
  }
}

export default new LoginPage()