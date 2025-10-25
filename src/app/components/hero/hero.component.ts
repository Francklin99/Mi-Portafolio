import { animate, style, transition, trigger } from '@angular/animations';
import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  animations: [
    trigger("fadeInUp", [
      transition(":enter", [
        style({ opacity: 0, transform: "translateY(20px)" }),
        animate("500ms ease-out", style({ opacity: 1, transform: "translateY(0)" })),
      ]),
    ]),
    trigger("fadeInScale", [
      transition(":enter", [
        style({ opacity: 0, transform: "scale(0.9)" }),
        animate("500ms 200ms ease-out", style({ opacity: 1, transform: "scale(1)" })),
      ]),
    ]),
  ],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  fullText = "Desarrollador Full Stack"
  displayText = ""

  ngOnInit() {
    this.animateText()
  }

  animateText() {
    let index = 0
    const interval = setInterval(() => {
      if (index < this.fullText.length) {
        this.displayText += this.fullText[index]
        index++
      } else {
        clearInterval(interval)
      }
    }, 100)
  }
}
