import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HlmFormFieldImports } from '@spartan-ng/helm/form-field';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HlmFormFieldImports],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('test-app');
}
