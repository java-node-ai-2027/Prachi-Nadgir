
exports.get404 = (req, res, next) => {
    res.status(404).render('PageNotFound', {
        pageTitle: 'Page Not Found',
        path: req.path,
        isAuthenticated: req.isLoggedIn
    });
};