function createBankAccount(initialDeposit=0, secretpin=null){
    let bankBalance = initialDeposit;
    let PIN = secretpin;
    const transactionHistory = [];
    const LIMIT_AMOUNT = 10000;
    const LIMIT_WINDOW_MINUTES = 30;
    // {transactionId, dateAndTimeOfTransaction, transactionType, amount}
    if(secretpin === null)
    {
        console.log(`Please enter your PIN!`);
        return;
    }
    if(initialDeposit > 0){
        transactionHistory.push({
            transactionId: `${transactionHistory.length + 1}`,
            dateAndTimeOfTransaction: new Date().toISOString(), //'10/11/2025, 3:42:27 pm'
            transactionType: "initial deposit",
            amount: initialDeposit,
            // timestamp : new Date().toISOString(),
        })


        console.log(`Initially deposited ${initialDeposit} successfully!`);
    }

    function getRecentTransactionTotal(transactionType)
    {
        const now = new Date();
        const THIRTY_MINUTES_MS = LIMIT_WINDOW_MINUTES * 60 * 1000;

        return transactionHistory
            .filter(t => t.transactionType === transactionType)
            .filter(t => (now - new Date(t.dateAndTimeOfTransaction)) < THIRTY_MINUTES_MS)
            .reduce((sum, t) => sum + t.amount, 0);
    }

    function getCurrentDateAndTime(){
        const now = new Date();
        return now.toLocaleString();
    }

    function currentBalance(){
        // if(pin !== PIN)
        // {
        //     console.log(`Incorrect PIN! Try again!`);
        //     return;
        // }
        console.log(`---------------------------------------------------------------------
                        Total Bank Balance: ${bankBalance}
---------------------------------------------------------------------`)
    }

    function printStatement(pin){
        if(transactionHistory.length === 0){
            return;
        }
        if(pin !== PIN)
        {
            console.log(`Incorrect PIN! Try again!`);
            return;
        }
        console.log(`------------------------- Bank Statement --------------------------`);
        transactionHistory.map((transaction) => (console.log(`${transaction.dateAndTimeOfTransaction} - ${transaction.transactionType} : ${transaction.amount}`)))

        currentBalance()
    }

    function depositAmount(amountToBeDeposited, pin){
        if(pin !== PIN)
        {
            console.log(`Incorrect PIN! Try again!`);
            return;
        }
        const totalDeposited = getRecentTransactionTotal("deposit");
        // console.log(new Date().toISOString - new Date(transactionHistory.at(-1)));

        if (totalDeposited + amountToBeDeposited > LIMIT_AMOUNT) {
            console.log(`⚠️ Deposit limit exceeded! You can only deposit ₹${LIMIT_AMOUNT - totalDeposited} more in the next 30 minutes.`);
            return;
        }
        bankBalance = bankBalance + amountToBeDeposited
        transactionHistory.push({
            transactionId: `${transactionHistory.length + 1}`,
            dateAndTimeOfTransaction: new Date().toISOString(),
            transactionType: "deposit",
            amount: amountToBeDeposited
        })
        console.log(`Successfully deposited ${amountToBeDeposited} into you bank account.`)

        currentBalance();
    }

    function withdrawAmount(amountToBeWithdrawn, pin){
        if(pin != PIN)
        {
            console.log(`Incorrect PIN! Try again!`);
            return;
        }
        const totalWithdrawn = getRecentTransactionTotal("withdraw");

        if (totalWithdrawn + amountToBeWithdrawn > LIMIT_AMOUNT) {
            console.log(`⚠️ Withdrawal limit exceeded! You can only withdraw ₹${LIMIT_AMOUNT - totalWithdrawn} more in the next 30 minutes.`);
            return;
        }
        if(amountToBeWithdrawn > bankBalance){
            console.log("Insufficient Balance!");
            currentBalance();
            return;
        }
        bankBalance = bankBalance - amountToBeWithdrawn;
        transactionHistory.push({
            transactionId: `${transactionHistory.length + 1}`,
            dateAndTimeOfTransaction: new Date().toISOString(), 
            transactionType: "withdraw",
            amount: amountToBeWithdrawn
        })
        console.log(`Successfully withdrawn ${amountToBeWithdrawn} from you bank account.`)
        currentBalance();
    }

    function changePIN(oldPin, newPin)
    {
        if(oldPin !== PIN)
        {
            console.log("Incorrect PIN! Try again!");
            return;
        }

        PIN = newPin;
        console.log(`PIN changed sucessfully!`);

    }

    return {
        depositAmount,
        printStatement,
        currentBalance,
        withdrawAmount,
        changePIN,
    }
}

const sundeeepAccount = createBankAccount(1000, '96578');

sundeeepAccount.depositAmount(7000, '96578');
sundeeepAccount.depositAmount(7000, '96578');

sundeeepAccount.withdrawAmount(4000, '96578');
sundeeepAccount.printStatement('96577');
