const loginPageLocator = {
    selectors: {
        usernameInput: { type: 'id', value: 'user-name' },
        passwordInput: { type: 'id', value: 'password' },
        loginButton: { type: 'id', value: 'login-button' },
        lockedUserMessage: { type: 'css', value: '[data-test="error"]' },
        errorMessage: { type: 'css', value: '[data-test="error"]' },
    }
}

module.exports = loginPageLocator