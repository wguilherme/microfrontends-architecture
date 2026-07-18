import { Component } from '@angular/core';
import { ShellLayout } from './layout/shell-layout';

@Component({
  selector: 'app-root',
  imports: [ShellLayout],
  template: '<app-shell-layout />',
})
export class App {}
