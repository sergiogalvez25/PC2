import { HttpInterceptorFn } from "@angular/common/http";

export const autenticadorInterceptor: HttpInterceptorFn = (req, next) => {
    const token = localStorage.getItem('token');
    if (token) {
        const peticionConToken = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });
        return next(peticionConToken);
    }
    return next(req);
}
