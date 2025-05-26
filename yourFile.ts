import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dependency-checker',
  templateUrl: './dependency-checker.component.html',
  styleUrls: ['./dependency-checker.component.css']
})
export class DependencyCheckerComponent implements OnInit {

  component_dependency_type: any[] = [];

  constructor() { }

  ngOnInit(): void {
    // Initialize component_dependency_type here
  }

  checkDependency(): string {
    if (this.component_dependency_type.length === 0) {
      return 'N/A';
    } else {
      // ...existing code...
    }
  }
}