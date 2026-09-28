import { monthname } from "@/enums/enums";


export function GetCurrectmonthName(){
     const date = new Date();
   const currectdate =  String(date.getDate()) + " " + String(monthname[date.getMonth() + 1]) + " " +  String(date.getFullYear());
   return currectdate;
}

export function formateHourGame( val :string)
{
    let dot = false;
    let vir = false;
    let valtarget = val;
    for( let i = 0; i < val.length; i++)
    {
         if(val[i] == '')
         {
            return "0";
         }

        if(val[i] == '.' && dot == true)
          {
            
            console.log("ja tem ponto")
             return val = "0";
          }
          if(val[i] == '.' && dot == false)
          {
          
           dot = true;

          }

           

    }

    return val;
}