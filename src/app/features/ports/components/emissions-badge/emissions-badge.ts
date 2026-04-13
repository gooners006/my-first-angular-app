import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';

@Component({
  selector: 'app-emissions-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="badge"
      [class]="'badge badge--' + colorClass()"
      [attr.aria-label]="'Emissions rating ' + rating()"
    >
      {{ rating() }}
    </span>
  `,
  styles: `
    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 700;
      color: #fff;
    }

    .badge--green { background: #38a169; }
    .badge--light-green { background: #68d391; color: #1a202c; }
    .badge--yellow { background: #ecc94b; color: #1a202c; }
    .badge--orange { background: #ed8936; }
    .badge--red { background: #e53e3e; }
    .badge--dark-red { background: #c53030; }
    .badge--gray { background: #a0aec0; }
  `,
})
export class EmissionsBadgeComponent {
  rating = input.required<string>();

  protected colorClass = computed(() => {
    const map: Record<string, string> = {
      A: 'green',
      B: 'light-green',
      C: 'yellow',
      D: 'orange',
      E: 'red',
      F: 'dark-red',
    };
    return map[this.rating()] ?? 'gray';
  });
}
