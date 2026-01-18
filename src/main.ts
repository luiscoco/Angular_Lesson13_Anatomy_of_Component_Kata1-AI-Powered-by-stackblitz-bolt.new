import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { ProperComponent, JustAClass } from './kata1-artifacts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProperComponent],
  template: `
    <div class="kata-container">
      <h1>Kata 1: The Irreducible Component</h1>

      <section class="attempt">
        <h2>❌ Attempt 1: Just a Class (No Template)</h2>
        <div class="error-box">
          <p><strong>Cannot use JustAClass in template!</strong></p>
          <p>Reason: It's just a TypeScript class without @Component decorator</p>
          <code>// &lt;just-a-class&gt;&lt;/just-a-class&gt; ← This won't work!</code>
        </div>
      </section>

      <section class="attempt">
        <h2>❌ Attempt 2: Just a Template (No Class)</h2>
        <div class="error-box">
          <p><strong>Cannot create a template without a component class!</strong></p>
          <p>Reason: Templates need a component context for data binding and logic</p>
          <code>// standalone .html files cannot be used as components</code>
        </div>
      </section>

      <section class="attempt">
        <h2>✅ Attempt 3: Full Angular Component</h2>
        <p><strong>This works!</strong> It has: @Component decorator, selector, template, and class</p>
        <app-proper-component></app-proper-component>
      </section>

      <section class="reflection">
        <h2>🤔 Reflection</h2>
        <div class="reflection-box">
          <h3>Why does Angular refuse "just HTML" or "just a class"?</h3>
          <ul>
            <li><strong>Just a class:</strong> No way to render it - Angular doesn't know WHAT to display or WHERE to display it</li>
            <li><strong>Just a template:</strong> No logic or state - who processes data binding? Who handles events?</li>
            <li><strong>Component = Class + Template + Metadata:</strong> This is the atomic unit that Angular can understand and render</li>
          </ul>
          <p><strong>Key Insight:</strong> Angular components are <em>irreducible</em> - you need all parts working together. The @Component decorator binds the class and template together, creating a cohesive, renderable unit.</p>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .kata-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 20px;
      font-family: system-ui, -apple-system, sans-serif;
    }

    h1 {
      color: #1976d2;
      border-bottom: 3px solid #1976d2;
      padding-bottom: 10px;
    }

    .attempt {
      margin: 30px 0;
      padding: 20px;
      background-color: #f5f5f5;
      border-radius: 8px;
    }

    .error-box {
      background-color: #ffebee;
      border-left: 4px solid #f44336;
      padding: 15px;
      margin-top: 10px;
    }

    .error-box code {
      display: block;
      margin-top: 10px;
      padding: 10px;
      background-color: #fff;
      border-radius: 4px;
      font-family: 'Courier New', monospace;
    }

    .reflection {
      margin-top: 40px;
      padding: 20px;
      background-color: #e3f2fd;
      border-radius: 8px;
    }

    .reflection-box {
      background-color: white;
      padding: 20px;
      border-radius: 4px;
      margin-top: 10px;
    }

    .reflection-box ul {
      line-height: 1.8;
    }

    .reflection-box li {
      margin: 10px 0;
    }

    .reflection-box strong {
      color: #1976d2;
    }

    .reflection-box em {
      color: #f44336;
      font-style: normal;
      font-weight: bold;
    }
  `]
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
