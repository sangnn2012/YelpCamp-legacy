var { validationResult } = require('express-validator');
var {
    campgroundRules,
    commentRules,
    registerRules
} = require('../middleware/validators');

// Helper to run validation
async function runValidation(rules, body) {
    var req = { body: body };
    for (var i = 0; i < rules.length; i++) {
        await rules[i].run(req);
    }
    return validationResult(req);
}

describe('Campground Validation', function() {
    test('should pass with valid data', async function() {
        var result = await runValidation(campgroundRules, {
            name: 'Test Campground',
            price: '20',
            image: 'https://example.com/image.jpg',
            description: 'A beautiful campground'
        });
        expect(result.isEmpty()).toBe(true);
    });

    test('should fail with empty name', async function() {
        var result = await runValidation(campgroundRules, {
            name: '',
            price: '20',
            image: 'https://example.com/image.jpg',
            description: 'A beautiful campground'
        });
        expect(result.isEmpty()).toBe(false);
    });

    test('should fail with invalid URL', async function() {
        var result = await runValidation(campgroundRules, {
            name: 'Test',
            price: '20',
            image: 'not-a-url',
            description: 'Description'
        });
        expect(result.isEmpty()).toBe(false);
    });

    test('should fail with missing description', async function() {
        var result = await runValidation(campgroundRules, {
            name: 'Test',
            price: '20',
            image: 'https://example.com/image.jpg',
            description: ''
        });
        expect(result.isEmpty()).toBe(false);
    });
});

describe('Comment Validation', function() {
    test('should pass with valid comment', async function() {
        var result = await runValidation(commentRules, {
            comment: { text: 'Great place!' }
        });
        expect(result.isEmpty()).toBe(true);
    });

    test('should fail with empty comment', async function() {
        var result = await runValidation(commentRules, {
            comment: { text: '' }
        });
        expect(result.isEmpty()).toBe(false);
    });
});

describe('Register Validation', function() {
    test('should pass with valid credentials', async function() {
        var result = await runValidation(registerRules, {
            username: 'testuser',
            password: 'password123'
        });
        expect(result.isEmpty()).toBe(true);
    });

    test('should fail with short password', async function() {
        var result = await runValidation(registerRules, {
            username: 'testuser',
            password: '123'
        });
        expect(result.isEmpty()).toBe(false);
    });

    test('should fail with short username', async function() {
        var result = await runValidation(registerRules, {
            username: 'ab',
            password: 'password123'
        });
        expect(result.isEmpty()).toBe(false);
    });

    test('should fail with non-alphanumeric username', async function() {
        var result = await runValidation(registerRules, {
            username: 'test@user',
            password: 'password123'
        });
        expect(result.isEmpty()).toBe(false);
    });
});
