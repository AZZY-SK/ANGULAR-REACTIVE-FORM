import { Component, OnInit } from '@angular/core';
import { students } from 'src/app/const/student';
import { istd } from 'src/app/model/student';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
   
   title = 'basic';
  
    students: istd[] = students;
}
