import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istudent } from '../../model/student';

import { studentArr } from '../../const/student';
import { MatSnackBar } from '@angular/material/snack-bar';



@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {
  
  editId !: string
  studentArr : Istudent[] = studentArr
  @ViewChild('fname') fname !: ElementRef
  @ViewChild('lname') lname !: ElementRef
  @ViewChild('email') email !: ElementRef
  @ViewChild('mobile') mobile !: ElementRef
  @ViewChild('city') city !: ElementRef

  isInEditMode : boolean = false

  constructor(
    private _snackBar : MatSnackBar  //Instance Injection of MatsnacBar service to show snackbar messages
    ) {
    
   }

  ngOnInit(): void {

  }

  onAddStd(){
    if(
      this.fname.nativeElement.value &&
      this.lname.nativeElement.value &&
      this.email.nativeElement.value &&
      this.mobile.nativeElement.value &&
      this.city.nativeElement.value 
    ){
      let newObj : Istudent = {
        fname : this.fname.nativeElement.value,
        lname : this.lname.nativeElement.value,
        email : this.email.nativeElement.value,
        mobile : this.mobile.nativeElement.value,
        city : this.city.nativeElement.value,
        id : Date.now().toString()

      }
        studentArr.unshift(newObj)

        this.fname.nativeElement.value = ''
        this.lname.nativeElement.value = ''
        this.email.nativeElement.value = ''
        this.mobile.nativeElement.value = ''
        this.city.nativeElement.value = ''

        this._snackBar.open(`The Student ${newObj.fname} ${newObj.lname} Has Been Added Successfully...!` , `Close` ,{
          duration :3000,
          horizontalPosition :'left',
          verticalPosition : 'bottom'
        })

    }
  }

  onEdit(std : Istudent){
    this.isInEditMode = true

    this.editId = std.id
    this.fname.nativeElement.value = std.fname
    this.lname.nativeElement.value = std.lname
    this.email.nativeElement.value = std.email
    this.mobile.nativeElement.value = std.mobile
    this.city.nativeElement.value = std.city
  }
  
  onUpdate(){
    let updateId = this.editId
    let getIndex = this.studentArr.findIndex(ele => ele.id === updateId)

    let update_Obj = {
      fname : this.fname.nativeElement.value,
      lname : this.lname.nativeElement.value,
      email : this.email.nativeElement.value,
      mobile : this.mobile.nativeElement.value,
      city : this.city.nativeElement.value,
      id : updateId
    }
      this.studentArr[getIndex] = update_Obj
      this.isInEditMode =false

      this.fname.nativeElement.value = ''
      this.lname.nativeElement.value = ''
      this.email.nativeElement.value = ''
      this.mobile.nativeElement.value = ''
      this.city.nativeElement.value = ''

      this._snackBar.open(`The Student Id ${updateId} Updated Successfully...!`,`Close` , {
          duration :3000,
          horizontalPosition :'left',
          verticalPosition : 'bottom'
      })
  }

  onRemove(id : string){
    let confirm = "Are you sure you want to Delete this?"

    if(confirm){
      let getIndex = this.studentArr.findIndex(ele => ele.id===id)

      this.studentArr.splice(getIndex , 1)
      this._snackBar.open(`the Student Id ${id} Removed Successfully...!` , `Close`, {
          duration :3000,
          horizontalPosition :'left',
          verticalPosition : 'bottom'
      })
    }
  }
}
