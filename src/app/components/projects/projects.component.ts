import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  animations: [
    trigger("fadeInUp", [
      transition(":enter", [
        style({ opacity: 0, transform: "translateY(20px)" }),
        animate("500ms ease-out", style({ opacity: 1, transform: "translateY(0)" })),
      ]),
    ]),
    trigger("staggerList", [
      transition("* => *", [
        query(
          ":enter",
          [
            style({ opacity: 0, transform: "translateY(20px)" }),
            stagger(100, [animate("500ms ease-out", style({ opacity: 1, transform: "translateY(0)" }))]),
          ],
          { optional: true },
        ),
      ]),
    ]),
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  activeCategory = "Todos"
  currentPage = 0
  projectsPerPage = 6
  categories = ["Todos", "Web", "Móvil", "IA"]

  projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      description:
        "Plataforma de comercio electrónico completa con carrito de compras, pagos y panel de administración.",
      image: "assets/images/projects/project1.jpg",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      category: "Web",
      github: "https://github.com/username/project1",
      demo: "https://project1-demo.com",
    },
    {
      id: 2,
      title: "Task Management App",
      description:
        "Aplicación de gestión de tareas con funcionalidades de arrastrar y soltar, notificaciones y colaboración en tiempo real.",
      image: "assets/images/projects/project2.jpg",
      technologies: ["Angular", "Firebase", "TypeScript"],
      category: "Web",
      github: "https://github.com/username/project2",
      demo: "https://project2-demo.com",
    },
    {
      id: 3,
      title: "Fitness Tracker",
      description:
        "Aplicación móvil para seguimiento de ejercicios, nutrición y progreso físico con visualizaciones de datos.",
      image: "assets/images/projects/project3.jpg",
      technologies: ["React Native", "Redux", "Node.js"],
      category: "Móvil",
      github: "https://github.com/username/project3",
      demo: "https://project3-demo.com",
    },
    {
      id: 4,
      title: "Real Estate Platform",
      description: "Plataforma para búsqueda y listado de propiedades con mapas interactivos y filtros avanzados.",
      image: "assets/images/projects/project4.jpg",
      technologies: ["Vue.js", "Django", "PostgreSQL"],
      category: "Web",
      github: "https://github.com/username/project4",
      demo: "https://project4-demo.com",
    },
    {
      id: 5,
      title: "Inventory Management System",
      description:
        "Sistema de gestión de inventario para pequeñas empresas con seguimiento de productos, ventas y reportes.",
      image: "assets/images/projects/project5.jpg",
      technologies: ["React", "Express", "MySQL", "Socket.io"],
      category: "Web",
      github: "https://github.com/username/project5",
      demo: "https://project5-demo.com",
    },
    {
      id: 6,
      title: "Weather App",
      description:
        "Aplicación móvil de pronóstico del tiempo con datos en tiempo real, notificaciones y widgets personalizables.",
      image: "assets/images/projects/project6.jpg",
      technologies: ["Flutter", "Dart", "OpenWeatherAPI"],
      category: "Móvil",
      github: "https://github.com/username/project6",
      demo: "https://project6-demo.com",
    },
    {
      id: 7,
      title: "Social Media Dashboard",
      description:
        "Panel de control para análisis de redes sociales con visualizaciones de datos y reportes automatizados.",
      image: "assets/images/projects/project7.jpg",
      technologies: ["React", "D3.js", "Node.js", "MongoDB"],
      category: "Web",
      github: "https://github.com/username/project7",
      demo: "https://project7-demo.com",
    },
    {
      id: 8,
      title: "AI Image Generator",
      description:
        "Herramienta de generación de imágenes basada en IA con múltiples estilos y opciones de personalización.",
      image: "assets/images/projects/project8.jpg",
      technologies: ["Python", "TensorFlow", "React", "FastAPI"],
      category: "IA",
      github: "https://github.com/username/project8",
      demo: "https://project8-demo.com",
    },
  ]

  get filteredProjects() {
    return this.activeCategory === "Todos"
      ? this.projects
      : this.projects.filter((project) => project.category === this.activeCategory)
  }

  get paginatedProjects() {
    return this.filteredProjects.slice(
      this.currentPage * this.projectsPerPage,
      (this.currentPage + 1) * this.projectsPerPage,
    )
  }

  get pageCount() {
    return Math.ceil(this.filteredProjects.length / this.projectsPerPage)
  }

  setActiveCategory(category: string) {
    this.activeCategory = category
    this.currentPage = 0
  }

  nextPage() {
    if (this.currentPage < this.pageCount - 1) {
      this.currentPage++
    }
  }

  prevPage() {
    if (this.currentPage > 0) {
      this.currentPage--
    }
  }
}
