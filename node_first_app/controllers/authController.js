exports.getLogin = (req, res, next) => {
    
    // console.log(req.get('Cookie').split(';')[0].trim().split('=')[0]);
      res.render('auth/login', {
        path: '/login',
        pageTitle: 'Login Dashboard',
        isAuthenticated:false
        
    
      });
};
exports.postLogin = (req, res, next) => {
    req.session.isLoggedIn = true;
    console.log(req.session.isLoggedIn)
//    res.setHeader('set-cookie','req.isLoggedIn=true')
   res.redirect('/');
};  