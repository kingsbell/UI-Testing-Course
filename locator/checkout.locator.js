const checkoutPageLocator = {
    selectors: {
        usernameInput: { type: 'id', value: 'user-name' },
        passwordInput: { type: 'id', value: 'password' },
        loginButton: { type: 'id', value: 'login-button' },
        addToCartButton: { type: 'id', value: 'add-to-cart-sauce-labs-bike-light' },
        shoppingCartIcon: { type: 'data-test', value: 'shopping-cart-link' },
        checkoutButton: { type: 'id', value: 'checkout' },
        firstNameInput: { type: 'id', value: 'first-name' },
        lastNameInput: { type: 'id', value: 'last-name' },
        postalCode: { type: 'id', value: 'postal-code' },
        continueButton: { type: 'id', value: 'continue' },
        finish: { type: 'id', value: 'finish' },
    }
}

module.exports = checkoutPageLocator