
import { AbstractControl,ValidationErrors } from "@angular/forms";

export class EmpIdvalidator{
       static IsEmpIdValid(control:AbstractControl): ValidationErrors|null{
        
           let val:string=control.value as string

            if(!val){
                return null
            }
           
            let regExp=/^EMP[0-9]{5}$/

         let valid=regExp.test(val);
            
             if(valid){
                  return null;
             } else{
               return {
                   pattern:true
                }
                
             }
       }
}