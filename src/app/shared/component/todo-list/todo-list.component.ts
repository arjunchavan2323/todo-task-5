import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { iTodo } from '../../nodel/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input()gettodos!:Array<iTodo>
@Output()emitremove:EventEmitter<string>=new EventEmitter<string>()
@Output()emitedit:EventEmitter<iTodo>=new EventEmitter<iTodo>()

  constructor(private _matdailog : MatDialog) { }

  ngOnInit(): void {
  }

  trackbytodo(index:number, todo:iTodo){
    return todo.TodoId
  }

  onremove(id:string){
   
   let config=new MatDialogConfig()
   config.width='400px'
   config.disableClose=true
   let matref=this._matdailog.open(GetconfirmComponent, config)
   matref.afterClosed()
   .subscribe((iscofirm) => {
    if(iscofirm){
this.emitremove.emit(id)
    }
   })
  }

  onedit(todoedit:iTodo){
this.emitedit.emit(todoedit)
  }



}