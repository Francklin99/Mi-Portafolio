import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [ NgFor, CommonModule ],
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
            stagger(200, [animate("500ms ease-out", style({ opacity: 1, transform: "translateY(0)" }))]),
          ],
          { optional: true },
        ),
      ]),
    ]),
  ],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  experiences = [
    {
      id: 1,
      position: "Senior Full Stack Developer",
      company: "Tech Innovations Inc.",
      location: "Ciudad de Guatemala",
      period: "Enero 2022 - Presente",
      description:
        "Lidero el desarrollo de aplicaciones web y móviles utilizando React, Node.js y MongoDB. Implementé una arquitectura de microservicios que mejoró el rendimiento en un 40%. Superviso un equipo de 5 desarrolladores.",
      responsibilities: [
        "Desarrollo de aplicaciones web y móviles de alta calidad",
        "Implementación de arquitecturas escalables",
        "Mentorización de desarrolladores junior",
        "Optimización de rendimiento y seguridad",
      ],
    },
    {
      id: 2,
      position: "Full Stack Developer",
      company: "Digital Solutions S.A.",
      location: "Ciudad de Guatemala",
      period: "Marzo 2019 - Diciembre 2021",
      description:
        "Desarrollé y mantuve múltiples aplicaciones web utilizando Angular, Express y PostgreSQL. Implementé un sistema de autenticación seguro y optimicé consultas de base de datos, reduciendo el tiempo de carga en un 30%.",
      responsibilities: [
        "Desarrollo frontend con Angular y Material Design",
        "Implementación de APIs RESTful con Express",
        "Diseño y optimización de bases de datos",
        "Integración con servicios de terceros",
      ],
    },
    {
      id: 3,
      position: "Frontend Developer",
      company: "WebTech Guatemala",
      location: "Ciudad de Guatemala",
      period: "Junio 2017 - Febrero 2019",
      description:
        "Desarrollé interfaces de usuario responsivas y accesibles utilizando React y Redux. Colaboré en la implementación de un design system que mejoró la consistencia visual y aceleró el desarrollo.",
      responsibilities: [
        "Desarrollo de interfaces de usuario con React",
        "Implementación de state management con Redux",
        "Optimización de rendimiento frontend",
        "Colaboración con diseñadores UX/UI",
      ],
    },
  ]
}
