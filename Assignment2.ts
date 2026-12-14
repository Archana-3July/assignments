/*1. Credit Score:
o If the credit score is above 750, the loan is automatically approved.
o If the credit score is between 650 and 750, additional checks are performed.
o If the credit score is below 650, the loan is denied.
1. Credit Score:
o If the credit score is above 750, the loan is automatically approved.
o If the credit score is between 650 and 750, additional checks are performed.
o If the credit score is below 650, the loan is denied.
*/
console.log("-----1.Credit Score-----");
let creditScore:number=720;

if(creditScore>=750){
    console.log("loan is automatically approved");
}
else if(creditScore>=650){
    console.log("Additional checks are performed")
}
else{
    console.log("The loan is denied");
}

/*2. Income:
o For credit scores between 650 and 750, the customer’s income must be at least $50,000
for the loan to be considered.*/

console.log("---------2.Income---------");
let income:number=50000;

if(creditScore>=650 && creditScore<=750){
    if(income>=50000){
        console.log("Loan is considered");
    }
    else{
        console.log("Income have at least 50000")
    }
}
else{
    console.log("Credit Score have 650 to 750");
}

/*3. Employment Status:
o If the customer’s income is at least 50,000, the system checks whether the customer is
employed.
o If the customer is unemployed, the loan is denied.*/

console.log("------------3.Employment Status-----------");
let isEmplyed:boolean=true;
if(income>=50000){
    if(isEmplyed=true){
    console.log("Loan is approved");
    }
    else{
        console.log("Customer is Unemployed,Loan is denied");
    }
}
else{
    console.log("Income have at least 50000,,Loan is denied");
}

/*4. Debt-to-Income Ratio:
o If the customer is employed, the system checks the debt-to-income (DTI) ratio.
o If the DTI ratio is less than 40%, the loan is approved.
o If the DTI ratio is 40% or greater, the loan is denied.*/

console.log("----------4.Debt-to-Income Ratio:----------")
let debtIncomeRatio:number=35.0;
if(isEmplyed=true){
    if(debtIncomeRatio<40){
        console.log("Loan is approved");
    }
    else{
        console.log("Loan is denied");
    }
}
