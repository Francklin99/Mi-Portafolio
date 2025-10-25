import { Injectable, signal, Inject, PLATFORM_ID } from "@angular/core"
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: "root",
})
export class ThemeService {
  private darkTheme = signal<boolean>(false);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.initTheme();
  }

  // Inicializa el tema una vez que sabemos que estamos en el navegador
  private initTheme(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Retrasar la ejecución hasta que el navegador esté listo
      setTimeout(() => {
        this.darkTheme.set(this.getInitialTheme());
        this.applyTheme();
      });
    }
  }

  // Recupera el tema inicial de localStorage o del sistema
  private getInitialTheme(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) {
        return savedTheme === "dark";
      }
    }
    // Si no hay preferencia guardada, se usa la preferencia del sistema
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  // Aplica el tema basado en el valor de darkTheme
  private applyTheme(): void {
    if (this.darkTheme()) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }

  // Método para alternar entre tema claro y oscuro
  toggleTheme(): void {
    this.darkTheme.update((current) => !current);
    if (isPlatformBrowser(this.platformId)) {
      // Solo accesible en el navegador
      localStorage.setItem("theme", this.darkTheme() ? "dark" : "light");
    }
    this.applyTheme();
  }

  // Método para saber si el tema es oscuro
  isDarkTheme(): boolean {
    return this.darkTheme();
  }
}
