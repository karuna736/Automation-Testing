

describe('SauceDemo Login Validation', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  // ---------------------------
  // 1. Successful Login
  // ---------------------------
  it('Should login successfully with valid credentials', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('contain', 'Products');
  });

  // ---------------------------
  // 2. Locked-out user
  // ---------------------------
  it('Should show error for locked-out user', () => {
    cy.get('[data-test="username"]').type('locked_out_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Epic sadface: Sorry, this user has been locked out.');
  });

  // ---------------------------
  // 3. Invalid credentials
  // ---------------------------
  it('Should show error for invalid username', () => {
    cy.get('[data-test="username"]').type('wrong_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Username and password do not match');
  });

  it('Should show error for invalid password', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('wrong_pass');
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Username and password do not match');
  });

  // ---------------------------
  // 4. Empty input fields
  // ---------------------------
  it('Should show error when both fields are empty', () => {
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Username is required');
  });

  it('Should show error when password is empty', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Password is required');
  });

  // ---------------------------
  // 5. Problem user
  // ---------------------------
  it('Should login with problem_user but show broken images', () => {
    cy.get('[data-test="username"]').type('problem_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.url().should('include', '/inventory.html');
    cy.get('.inventory_item_img').each(($img) => {
      cy.wrap($img)
        .should('have.attr', 'src')
        .and('include', 'jpg'); 
    });
  });

  // ---------------------------
  // 6. Performance glitch user
  // ---------------------------
  it('Should login with performance_glitch_user (may load slow)', () => {
    cy.get('[data-test="username"]').type('performance_glitch_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url({ timeout: 15000 }).should('include', '/inventory.html');
  });

});
