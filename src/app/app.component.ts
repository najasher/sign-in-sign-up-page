import { Component } from '@angular/core';
import { FormBuilder,Validator, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  submit=false
  submitsign=false
  title = 'loginmaterial';
  hide =true
  loginhide=true
  constructor(private fb:FormBuilder){}
 
  loginform=this.fb.group({
    email:['',[Validators.required,Validators.email]],
    password:['',[Validators.required]]

  
   
  })


  logoutform=this.fb.group({
    firstname:['',[Validators.required]],
    lastname:['',[Validators.required]],
    age:['',[Validators.required]],
    gender:['',[Validators.required]],
    password:['',[Validators.required]],
    confirmpassword:['',[Validators.required]]

    
  })


  get AllControls(){
    return this.loginform.controls
  }

  get signup(){
    return this.logoutform.controls
  }

   
onsubmit(){
  this.submit=true
  // console.log(values)
}
onsubmitsignup(){
  this.submit=true
}

  }
  

