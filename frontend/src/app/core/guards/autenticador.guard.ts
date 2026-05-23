import { CanActivateFn, Router } from "@angular/router";
import { inject } from "@angular/core";
import { AutenticacionService } from "../services/Autenticacion.service";

export const autenticadorGuard: CanActivateFn = () => {
    // inject los servicios necesarios
    const autenticacionService = inject(AutenticacionService);
    const router = inject(Router);
    // si hay token (esta logeado saca true sino pasa al login )

    if (autenticacionService.isLoggedIn()) {
        return true;
    } else {
        router.navigate(['/login']);
        return false;
    }

}   