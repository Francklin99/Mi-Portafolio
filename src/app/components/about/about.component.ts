import { animate, style, transition, trigger } from '@angular/animations';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule], // Remove BrowserAnimationsModule from here
  animations: [trigger("fadeInUp", [
    transition(":enter", [
      style({ opacity: 0, transform: "translateY(20px)" }),
      animate("500ms ease-out", style({ opacity: 1, transform: "translateY(0)" })),
    ]),
  ])],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {

}
