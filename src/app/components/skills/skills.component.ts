import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { Component } from '@angular/core';
import { NgSwitchDefault } from '@angular/common';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [ NgSwitchDefault, CommonModule ],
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
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML5/CSS3", level: 95 },
        { name: "JavaScript/TypeScript", level: 90 },
        { name: "React", level: 90 },
        { name: "Angular", level: 85 },
        { name: "Vue.js", level: 75 },
        { name: "Tailwind CSS", level: 85 },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Express", level: 85 },
        { name: "NestJS", level: 80 },
        { name: "Django", level: 75 },
        { name: "Spring Boot", level: 70 },
        { name: "ASP.NET Core", level: 65 },
      ],
    },
    {
      title: "Bases de Datos",
      skills: [
        { name: "MongoDB", level: 85 },
        { name: "PostgreSQL", level: 80 },
        { name: "MySQL", level: 85 },
        { name: "Firebase", level: 75 },
        { name: "Redis", level: 70 },
      ],
    },
    {
      title: "Móvil",
      skills: [
        { name: "React Native", level: 80 },
        { name: "Flutter", level: 70 },
        { name: "Ionic", level: 75 },
      ],
    },
    {
      title: "DevOps",
      skills: [
        { name: "Docker", level: 80 },
        { name: "Kubernetes", level: 70 },
        { name: "CI/CD", level: 75 },
        { name: "AWS", level: 75 },
        { name: "Azure", level: 70 },
      ],
    },
    {
      title: "Otros",
      skills: [
        { name: "Git", level: 90 },
        { name: "GraphQL", level: 75 },
        { name: "RESTful APIs", level: 90 },
        { name: "Testing", level: 80 },
        { name: "Agile/Scrum", level: 85 },
      ],
    },
  ]

  programmingLanguages = ["JavaScript", "TypeScript", "Python", "Java", "C#", "PHP", "Go"]
}
