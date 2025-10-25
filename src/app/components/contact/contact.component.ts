import { animate, style, transition, trigger } from '@angular/animations';
import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { CommonModule } from '@angular/common';
import {FormsModule} from '@angular/forms';

interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}


@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ CommonModule, NgIf, FormsModule ],
  animations: [
    trigger("fadeInUp", [
      transition(":enter", [
        style({ opacity: 0, transform: "translateY(20px)" }),
        animate("500ms ease-out", style({ opacity: 1, transform: "translateY(0)" })),
      ]),
    ]),
    trigger("fadeIn", [
      transition(":enter", [
        style({ opacity: 0 }),
        animate("300ms", style({ opacity: 1 })),
      ]),
    ]),
  ],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})

export class ContactComponent {
  formData: ContactForm = {
    name: "",
    email: "",
    subject: "",
    message: "",
  }

  isSubmitting = false
  isSubmitted = false
  error = ""

  onSubmit() {
    this.isSubmitting = true
    this.error = ""

    // Simulate API call
    setTimeout(() => {
      try {
        // Reset form
        this.formData = {
          name: "",
          email: "",
          subject: "",
          message: "",
        }
        this.isSubmitted = true

        // Reset success message after 5 seconds
        setTimeout(() => {
          this.isSubmitted = false
        }, 5000)
      } catch (err) {
        this.error = "Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo."
      } finally {
        this.isSubmitting = false
      }
    }, 1500)
  }
}
