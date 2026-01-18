import { Component } from '@angular/core';

@Component({
  selector: 'app-list-customers',
  standalone: false,
  templateUrl: './list-customers.html',
  styleUrl: './list-customers.css',
})
export class ListCustomers {
  customers=[
  {"id":1, "name":"John Doe", "age": 30, "picture":"https://www.pinterest.com/pin/203225001930536958/"},
  {"id":2, "name":"Jane Smith", "age": 25, "picture":"https://www.pinterest.com/pin/203225001930536958/"},
  {"id":3, "name":"Mike Johnson", "age": 40, "picture":"https://www.pinterest.com/pin/203225001930536958/"},
  {"id":4, "name":"Sarah Williams", "age": 35, "picture":"https://www.pinterest.com/pin/203225001930536958/"},
  {"id":5, "name":"David Brown", "age": 28, "picture":"https://www.pinterest.com/pin/203225001930536958/"}
]
}
