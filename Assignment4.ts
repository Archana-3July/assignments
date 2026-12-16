


let Transactions:number[]=[50000,-2000,3000,-15000,-200,-300,4000,-3000];
let TotalCredit:number=0;
let TotalDebit:number=0;
let CreditCount:number=0;
let DebitCount:number=0;
let Amount:number=0;
let SuspiciousCredit:number=0;
let SuspiciousDebit:number=0;
//1.Print total number of credit and debit transactions completed
for(let i=0;i<Transactions.length;i++){
    Amount=Transactions[i];
    if(Amount>0){
        CreditCount++;
    TotalCredit=TotalCredit+Amount;
    }
    else if(Amount<0){
        DebitCount++;
        TotalDebit=TotalDebit+Math.abs(Amount);
    }
    
    }

    //1.Print the total number of credit and debit transactions completed
    console.log("Total number of Credit Transctions:",CreditCount);
    console.log("Total number of Debit Transctions:",DebitCount);
    
    //2.Print the total amount credited and debited in account
    console.log("Total amount of Credit Transactions:",TotalCredit);
    console.log("Total amount of Debit Transactions:",TotalDebit);

    //3.Print total amount remaining at the end in Bank Account
    let RemainingBalance:number=TotalCredit-TotalDebit;
    console.log("Remaining Amount:",RemainingBalance);

    //4.If any transaction limit exceeds +/- 10000 then print the message “Suspicious credit/ debit
    //Transaction with Amount” and also print total number of suspicious transactions
    if(Amount>1000){
    console.log("Suspicious Credit Transaction with Amount:",Amount);
    SuspiciousCredit++;
    }
    else if(Amount<-1000){
        console.log("Suspicious Debit Transaction with Amount:",Amount);
        SuspiciousDebit++;
    }

    