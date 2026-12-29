import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DoCheck,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { LifecycleLogEntry } from '../models/lifecycle-log.model';

@Component({
  selector: 'app-lifecycle-demo',
  standalone: true,
  templateUrl: './lifecycle-demo.component.html',
  styleUrl: './lifecycle-demo.component.css',
})
export class LifecycleDemoComponent
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  @Input() studentName = 'Aarav Sharma';
  @Input() marks = 88;
  @Input() logSink!: (hook: string, phase: LifecycleLogEntry['phase'], message: string) => void;

  @ViewChild('statusHeading') statusHeading?: ElementRef<HTMLHeadingElement>;

  constructor() {
    console.log('[Constructor] LifecycleDemoComponent instance created');
  }

  private record(hook: string, phase: LifecycleLogEntry['phase'], message: string): void {
    console.log(`[Lifecycle] ${hook}: ${message}`);
    if (this.logSink) {
      this.logSink(hook, phase, message);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    const summary = Object.keys(changes)
      .filter((key) => key !== 'logSink')
      .map((key) => {
        const change = changes[key];
        const prev = change.previousValue === undefined ? 'undefined' : change.previousValue;
        return `${key}: ${prev} -> ${change.currentValue} (firstChange=${change.firstChange})`;
      })
      .join(' | ');
    this.record('ngOnChanges()', 'Change Detection', summary || 'Input reference initialized');
  }

  ngOnInit(): void {
    this.record(
      'ngOnInit()',
      'Creation',
      `Initialized component for ${this.studentName} (${this.marks} marks)`
    );
  }

  ngDoCheck(): void {
    this.record('ngDoCheck()', 'Change Detection', 'Angular ran custom/default change detection check');
  }

  ngAfterContentInit(): void {
    this.record(
      'ngAfterContentInit()',
      'Creation',
      'Projected <ng-content> from parent has been initialized'
    );
  }

  ngAfterContentChecked(): void {
    this.record(
      'ngAfterContentChecked()',
      'Change Detection',
      'Projected <ng-content> checked for updates'
    );
  }

  ngAfterViewInit(): void {
    const headingText = this.statusHeading?.nativeElement.textContent?.trim() ?? 'ready';
    this.record(
      'ngAfterViewInit()',
      'Creation',
      `Own view initialized (ViewChild heading="${headingText}")`
    );
  }

  ngAfterViewChecked(): void {
    this.record(
      'ngAfterViewChecked()',
      'Change Detection',
      'Component view and child views finished checking'
    );
  }

  ngOnDestroy(): void {
    this.record(
      'ngOnDestroy()',
      'Destruction',
      `Cleaning up LifecycleDemoComponent for ${this.studentName}`
    );
  }
}
