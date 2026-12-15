import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { EmpIdvalidator } from 'src/app/validators/EmpIdValidaror';


@Component({
  selector: 'app-reactiveform',
  templateUrl: './reactiveform.component.html',
  styleUrls: ['./reactiveform.component.scss']
})
export class ReactiveformComponent implements OnInit {
  [x: string]: any;

  GenderArr = ['Male', 'Female', 'Others'];


  Signupform!: FormGroup;
  constructor() { }

  ngOnInit(): void {
    this.OnSignup()
    this.IsAddressSamehandler()
    this.handlePermenentAddress()
  }

  // create function
  OnSignup() {
    this.Signupform = new FormGroup({
      username: new FormControl(null, [Validators.required, Validators.minLength(5), Validators.maxLength(12), Validators.pattern('^[a-zA-Z]+$')]),
      email: new FormControl(null, [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]),
      EmpId: new FormControl(null, [Validators.required, EmpIdvalidator.IsEmpIdValid]),
      Gender: new FormControl('Male', [Validators.required]),
      CurrentAddress: new FormGroup({
        Country: new FormControl(null, [Validators.required]),
        State: new FormControl(null, [Validators.required]),
        City: new FormControl(null, [Validators.required]),
        Pincode: new FormControl(null, [Validators.required])
      }),
      PermenentAddress: new FormGroup({
        Country: new FormControl(null,),
        State: new FormControl(null),
        City: new FormControl(null),
        Pincode: new FormControl(null)
      }),
      IsAddressSame:new FormControl({value:false,disabled:true})

    })
  }


  IsAddressSamehandler(){
         const CurrentAddress= this.Signupform.get('CurrentAddress')
             CurrentAddress?.valueChanges
             .subscribe(res=>{
                    // console.log(res)
                    if(CurrentAddress.valid){
                         this.Signupform.get('IsAddressSame')?.enable()
                    }else{
                         this.Signupform.get('IsAddressSame')?.reset(),
                         this.Signupform.get('IsAddressSame')?.disable()
                    }
             })
  }


    handlePermenentAddress() {
         const IsAddressSame=  this.Signupform.get('IsAddressSame')
         const CurrentAddress= this.Signupform.get('CurrentAddress')
         const PermenentAddress= this.Signupform.get('PermenentAddress')

          IsAddressSame?.valueChanges
           .subscribe(res=>{
                 if(res){
                   const CurrentAddressval=CurrentAddress?.value
                    PermenentAddress?.patchValue(CurrentAddressval) 
                    PermenentAddress?.disable()                     
                 }else{
                     PermenentAddress?.reset()
                     PermenentAddress?.enable()
                 }
           })
    }



  get username() {
    return this.Signupform.get('username') as FormControl
  }

  get email() {
    return this.Signupform.get('email') as FormControl
  }

  get EmpId() {
    return this.Signupform.get('EmpId') as FormControl
  }

  get CurrentAddress() {
    return this.Signupform.get('CurrentAddress') as FormGroup;
  }

  get PermenentAddress() {
    return this.Signupform.get('PermenentAddress') as FormGroup;
  }


  // Current Address
  get Country() {
    return this.CurrentAddress.get('Country') as FormControl;
  }

  get State() {
    return this.CurrentAddress.get('State') as FormControl;
  }

  get City() {
    return this.CurrentAddress.get('City') as FormControl;
  }

  get Pincode() {
    return this.CurrentAddress.get('Pincode') as FormControl;
  }


  get PermanentCountry() {
    return this.PermenentAddress.get('Country') as FormControl;
  }

  get PermanentState() {
    return this.PermenentAddress.get('State') as FormControl;
  }

  get PermanentCity() {
    return this.PermenentAddress.get('City') as FormControl;
  }

  get PermanentPincode() {
    return this.PermenentAddress.get('Pincode') as FormControl;
  }

  onsubmit() {
    console.log(this.Signupform)
    if (this.Signupform.invalid) {
      this.Signupform.markAllAsTouched()
    }
  }
}
