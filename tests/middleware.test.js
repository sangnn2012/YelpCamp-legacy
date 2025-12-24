var middleware = require('../middleware');

describe('isLoggedIn Middleware', function() {
    var req, res, next;

    beforeEach(function() {
        req = {
            isAuthenticated: jest.fn(),
            flash: jest.fn()
        };
        res = {
            redirect: jest.fn()
        };
        next = jest.fn();
    });

    test('should call next() when user is authenticated', function() {
        req.isAuthenticated.mockReturnValue(true);

        middleware.isLoggedIn(req, res, next);

        expect(next).toHaveBeenCalled();
        expect(res.redirect).not.toHaveBeenCalled();
    });

    test('should redirect when user is not authenticated', function() {
        req.isAuthenticated.mockReturnValue(false);

        middleware.isLoggedIn(req, res, next);

        expect(next).not.toHaveBeenCalled();
        expect(req.flash).toHaveBeenCalledWith('error', 'You need to be logged in to do that');
        expect(res.redirect).toHaveBeenCalledWith('/login');
    });
});
