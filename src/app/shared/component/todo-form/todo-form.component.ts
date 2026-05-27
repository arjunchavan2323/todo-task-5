import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { iTodo } from '../../nodel/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {
  @Input()gettodos!:iTodo
isineditmode :boolean=false
@ViewChild('todoform') todoform!:NgForm
@Output()emitaddtod :EventEmitter<iTodo>=new EventEmitter<iTodo>()
@Output()emitupdate :EventEmitter<iTodo>=new EventEmitter<iTodo>()

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['gettodos'].currentValue){
      this.todoform.form.patchValue(this.gettodos)
      this.isineditmode=true
    }
  }

  onsubmit(){
  if(this.todoform.valid){
    let new_todos:iTodo={
      ...this.todoform.value,
      TodoId:Date.now().toString()
    }
    this.emitaddtod.emit(new_todos)
    this.todoform.reset()
  }
  }

  onupdate(){
    let new_updatetodo:iTodo={
      ...this.todoform.value,
      TodoId:this.gettodos.TodoId
    }
    this.emitupdate.emit(new_updatetodo)
    this.todoform.reset()
    this.isineditmode=false
  }

}
