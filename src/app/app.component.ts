import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AutomationEngineService } from './automation-engine.service';

@Component({
  selector: 'ac-root',
  imports: [CommonModule],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.css',
})
export class AppComponent {
  private eggClicks = 0;
  readonly eggMessage = signal<string | null>(null);

  constructor(readonly engine: AutomationEngineService) {}

  runAll(): void {
    this.engine.runAll();
  }

  toggle(id: string): void {
    this.engine.toggleRule(id);
  }

  onFooterClick(): void {
    this.eggClicks++;
    if (this.eggClicks >= 3) {
      this.eggClicks = 0;
      this.eggMessage.set('Keep the change, ya filthy animal. 🎄');
      setTimeout(() => this.eggMessage.set(null), 4000);
    }
  }
}
