import { Component, OnInit } from '@angular/core';
import { iTodo } from '../../nodel/todo';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
  editobje!:iTodo
TodoArr:Array<iTodo>=[
  {
    TodoItem:'Iphone',
    TodoId:'234'
  },
  {
    TodoItem:'Samsung',
    TodoId:'2434'
  },
  {
    TodoItem:'Vivo',
    TodoId:'23454'
  },

]
  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }

  onaddtodo(addtodos:iTodo){
    this.TodoArr.push(addtodos)
    this._snackbar.opensnackbar(`Todo Added successfully ${addtodos.TodoItem}`)
  }

  onremove(id:string){
    let getIndex=this.TodoArr.findIndex(t => (t.TodoId===id))
   let removed= this.TodoArr.splice(getIndex, 1)
    this._snackbar.opensnackbar(`Todo Removed successfully ${removed[0].TodoId}`)

  }

  onedits(editadd:iTodo){
this.editobje=editadd
  }

  onupdate(updatetodo:iTodo){
    let getindex=this.TodoArr.findIndex(t => (t.TodoId===updatetodo.TodoId))
    this.TodoArr[getindex]=updatetodo
    this._snackbar.opensnackbar(`Todo Updated successfully ${updatetodo.TodoItem}`)

  }

}
