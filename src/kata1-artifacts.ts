// =========================================
// KATA 1: The Irreducible Component
// =========================================

// ❌ ATTEMPT 1: Just a Class (NO TEMPLATE)
// This is just a TypeScript class - Angular doesn't recognize it as a component
export class JustAClass {
  name = 'I am just a class';

  greet() {
    return `Hello from ${this.name}`;
  }
}

// Why this fails:
// - No @Component decorator
// - No template
// - No selector
// - Angular has no way to render this or know where to place it in the DOM

/*
// ❌ ATTEMPT 2: Just a Template (NO CLASS)
// This is impossible in Angular's architecture
// You cannot have a template file without a component class to bind it to
// Angular templates MUST be associated with a component decorator

// If we tried to create a standalone .html file like:
// just-template.html:
// <div>
//   <h2>I am just a template</h2>
//   <p>But I have no class to process me!</p>
// </div>

// Why this fails:
// - No component class means no lifecycle hooks
// - No place to define logic, state, or data binding
// - No @Component decorator to register it with Angular
// - No way to reference it in other templates (no selector)
// - Templates need a component context to evaluate expressions
*/

// ✅ ATTEMPT 3: Full Angular Component
// This works because it has ALL required pieces
import { Component } from '@angular/core';

@Component({
  selector: 'app-proper-component',
  standalone: true,
  template: `
    <div class="component-box">
      <h2>✅ I am a proper Angular component!</h2>
      <p>Name: {{ name }}</p>
      <p>Message: {{ greet() }}</p>
      <button (click)="incrementCounter()">Clicked {{ counter }} times</button>
    </div>
  `,
  styles: [`
    .component-box {
      border: 2px solid #4CAF50;
      border-radius: 8px;
      padding: 20px;
      margin: 20px 0;
      background-color: #f0f8f0;
    }

    button {
      background-color: #4CAF50;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 4px;
      cursor: pointer;
      margin-top: 10px;
    }

    button:hover {
      background-color: #45a049;
    }
  `]
})
export class ProperComponent {
  name = 'Proper Component';
  counter = 0;

  greet() {
    return `Hello from ${this.name}`;
  }

  incrementCounter() {
    this.counter++;
  }
}

// Why this works:
// ✅ Has @Component decorator - tells Angular this is a component
// ✅ Has a selector - tells Angular where to place it in the DOM
// ✅ Has a template - defines what to render
// ✅ Has a class - provides logic, state, and behavior
// ✅ Can be used in other templates via its selector: <app-proper-component></app-proper-component>
