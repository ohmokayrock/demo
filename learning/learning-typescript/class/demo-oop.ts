export { };

type balanceAccount = {
    accountNo: string;
    balanceAccount: number;
};

class BankAccount {
    private static balanceAccount: balanceAccount[] = [];

    // Providing an account number creates an account. Omitting it creates no account.
    constructor(accountNo?: string) {
        if (accountNo !== undefined) {
            this.addAccountNo(accountNo);
        }
    }

    private addAccountNo(newAccountNo: string): void {
        if (newAccountNo.trim() === "") {
            throw new Error("AccountNo must not be empty");
        }
        if (BankAccount.balanceAccount.some((account) =>
            account.accountNo === newAccountNo)) {
            throw new Error("AccountNo is duplicate");
        }
        BankAccount.balanceAccount.push({
            accountNo: newAccountNo,
            balanceAccount: 0
        });
        console.log("Add Account Success");
    }

    private findAccount(accountNo: string): balanceAccount {
        const account = BankAccount.balanceAccount.find(
            (account) => account.accountNo === accountNo
        );
        if (account === undefined) {
            throw new Error("AccountNo is invalid");
        }
        return account;
    }

    public getAccount(accountNo: string): boolean {
        this.findAccount(accountNo);
        return true;
    }

    private validateAmount(amount: number): void {
        if (!Number.isFinite(amount) || amount <= 0) {
            throw new Error("Amount must be a finite number greater than 0");
        }
    }

    protected showBalance(accountNo: string): balanceAccount {
        return { ...this.findAccount(accountNo) };
    }

    protected addBalance(accountNo: string, addBalance: number): balanceAccount {
        this.validateAmount(addBalance);
        const account = this.findAccount(accountNo);
        account.balanceAccount += addBalance;
        return { ...account };
    }

    protected withDrawBalance(accountNo: string, withDrawBalance: number): balanceAccount {
        this.validateAmount(withDrawBalance);
        const account = this.findAccount(accountNo);
        if (account.balanceAccount < withDrawBalance) {
            throw new Error(`Balance is not enough. Your balance is ${account.balanceAccount}`);
        }
        account.balanceAccount -= withDrawBalance;
        return { ...account };
    }
}

class ActionUser extends BankAccount {
    public getBalance(accountNo: string): void {
        const account = this.showBalance(accountNo);
        this.printLog(account.accountNo, account.balanceAccount);
    }

    public getAccountNo(accountNo: string): void {
        this.getAccount(accountNo);
        console.log(`Account ${accountNo} is visible`);
    }

    public deposit(accountNo: string, depositAmount: number): void {
        const account = this.addBalance(accountNo, depositAmount);
        this.printLog(account.accountNo, account.balanceAccount);
    }

    public withDraw(accountNo: string, withDrawAmount: number): void {
        const account = this.withDrawBalance(accountNo, withDrawAmount);
        this.printLog(account.accountNo, account.balanceAccount);
    }

    private printLog(accountNo: string, balance: number): void {
        console.log(`Now account ${accountNo} balance is ${balance}`);
    }
}

const account1 = new BankAccount("Test1");
const account2 = new BankAccount("Test2");

const actionUser = new ActionUser();
actionUser.getAccountNo("Test1");
actionUser.deposit("Test1", 1000);
actionUser.withDraw("Test1", 200);

actionUser.getBalance("Test1");
actionUser.getBalance("Test2");
